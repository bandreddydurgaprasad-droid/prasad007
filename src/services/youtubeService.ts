/**
 * YouTube API Service for Live TV Channels
 * Handles:
 * 1. Official YouTube IFrame Player API (window.YT) dynamic loader & lifecycle
 * 2. YouTube Data API v3 integration via server proxy (/api/youtube/*)
 * 3. Live video resolution, viewer count stats, and live stream discovery
 */

export interface YouTubeLiveStreamDetails {
  videoId: string;
  found: boolean;
  isLive: boolean;
  title: string;
  description: string;
  channelTitle: string;
  channelId: string;
  viewerCount: number | null;
  embeddable: boolean;
  thumbnail?: string;
  startTime?: string | null;
  fallback?: boolean;
}

export interface YouTubeLiveSearchResult {
  videoId: string;
  title: string;
  description: string;
  channelTitle: string;
  channelId: string;
  publishedAt: string;
  thumbnailUrl: string;
}

export interface YouTubeApiStatus {
  status: string;
  configured: boolean;
  iframeApiActive: boolean;
  message?: string;
}

export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  getPlayerState: () => number;
  getPlaybackQuality: () => string;
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          videoId?: string;
          playerVars?: Record<string, any>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

// 1. YouTube IFrame API Script Loader
let iframeApiPromise: Promise<typeof window.YT> | null = null;

export function loadYouTubeIFrameApi(): Promise<typeof window.YT> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window not available'));
  }

  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }

  if (iframeApiPromise) {
    return iframeApiPromise;
  }

  iframeApiPromise = new Promise((resolve, reject) => {
    // Check if script is already in the document
    const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]');

    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousReady) {
        try {
          previousReady();
        } catch {}
      }
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API failed to initialize properly'));
      }
    };

    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        iframeApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API script'));
      };
      const firstScript = document.getElementsByTagName('script')[0];
      if (firstScript && firstScript.parentNode) {
        firstScript.parentNode.insertBefore(tag, firstScript);
      } else {
        document.head.appendChild(tag);
      }
    }

    // Safety timeout in case callback doesn't fire
    setTimeout(() => {
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      }
    }, 4000);
  });

  return iframeApiPromise;
}

// Storage Key for user-configured YouTube Data API v3 Key
export const STORAGE_KEY_YOUTUBE_API_KEY = 'telugu_tv_youtube_api_key_v1';

export function getStoredYouTubeApiKey(): string {
  if (typeof window === 'undefined') return '';
  try {
    return (localStorage.getItem(STORAGE_KEY_YOUTUBE_API_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function setStoredYouTubeApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    const cleaned = key.trim();
    if (cleaned) {
      localStorage.setItem(STORAGE_KEY_YOUTUBE_API_KEY, cleaned);
    } else {
      localStorage.removeItem(STORAGE_KEY_YOUTUBE_API_KEY);
    }
    window.dispatchEvent(new CustomEvent('youtube_api_key_changed', { detail: { key: cleaned } }));
  } catch (err) {
    console.warn('Failed to save YouTube API key to localStorage', err);
  }
}

export function removeStoredYouTubeApiKey(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY_YOUTUBE_API_KEY);
    window.dispatchEvent(new CustomEvent('youtube_api_key_changed', { detail: { key: '' } }));
  } catch {}
}

/**
 * Validate a YouTube Data API v3 Key
 */
export async function validateYouTubeApiKey(
  keyToTest?: string
): Promise<{ valid: boolean; message: string; quotaExceeded?: boolean }> {
  const key = (keyToTest ?? getStoredYouTubeApiKey()).trim();
  if (!key) {
    return { valid: false, message: 'Please enter a valid YouTube API key.' };
  }

  // 1. First attempt verification via server endpoint
  try {
    const res = await fetch(`/api/youtube/validate?apiKey=${encodeURIComponent(key)}`, {
      headers: { 'x-youtube-api-key': key },
    });
    if (res.ok) {
      const data = await res.json();
      return {
        valid: Boolean(data.valid),
        message: data.message || (data.valid ? 'API Key verified successfully!' : 'Validation failed.'),
      };
    }
  } catch {
    // If server is not responding, fallback to direct Google YouTube endpoint check
  }

  // 2. Client-side direct check against Google YouTube Data API v3
  try {
    const testUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=Ks-_Mh1QhMc&key=${encodeURIComponent(key)}`;
    const res = await fetch(testUrl);
    const data = await res.json();
    if (res.ok) {
      return { valid: true, message: 'Connected directly to Google YouTube Data API v3!' };
    } else {
      const isQuota = data.error?.errors?.[0]?.reason === 'quotaExceeded';
      return {
        valid: false,
        quotaExceeded: isQuota,
        message: data.error?.message || 'Invalid API key or quota exceeded.',
      };
    }
  } catch (err) {
    return {
      valid: false,
      message: 'Network error contacting YouTube API. Check your internet connection.',
    };
  }
}

// 2. Query YouTube API Status
export async function getYouTubeApiStatus(): Promise<YouTubeApiStatus> {
  const storedKey = getStoredYouTubeApiKey();
  const headers: Record<string, string> = {};
  if (storedKey) {
    headers['x-youtube-api-key'] = storedKey;
  }

  try {
    const res = await fetch('/api/youtube/status', { headers });
    if (!res.ok) throw new Error('Status request failed');
    const data: YouTubeApiStatus = await res.json();
    
    // If client has stored key, ensure configured is marked true
    if (storedKey && !data.configured) {
      data.configured = true;
      data.message = 'YouTube Data API active via in-app configuration.';
    }
    return data;
  } catch {
    return {
      status: storedKey ? 'online_client' : 'offline',
      configured: Boolean(storedKey),
      iframeApiActive: true,
      message: storedKey
        ? 'Client-side YouTube Data API key configured.'
        : 'Operating with client-side YouTube IFrame Player API.',
    };
  }
}

// Helper to make authenticated requests with client stored key header
function getAuthHeaders(): Record<string, string> {
  const key = getStoredYouTubeApiKey();
  return key ? { 'x-youtube-api-key': key } : {};
}

// 3. Fetch Live Stream Details (Live Status, Viewer Count, Title)
export async function fetchLiveVideoDetails(videoId: string): Promise<YouTubeLiveStreamDetails | null> {
  if (!videoId) return null;
  const headers = getAuthHeaders();
  const storedKey = getStoredYouTubeApiKey();

  try {
    const res = await fetch(`/api/youtube/video-details?videoId=${encodeURIComponent(videoId)}`, {
      headers,
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Continue to direct client fallback if local proxy fails
  }

  // Direct client fallback if storedKey exists
  if (storedKey) {
    try {
      const directUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,liveStreamingDetails,status&id=${encodeURIComponent(
        videoId
      )}&key=${encodeURIComponent(storedKey)}`;
      const res = await fetch(directUrl);
      if (res.ok) {
        const data = await res.json();
        const item = data.items?.[0];
        if (!item) {
          return { videoId, found: false, isLive: false, title: '', description: '', channelTitle: '', channelId: '', viewerCount: null, embeddable: true };
        }
        const isLive = item.snippet?.liveBroadcastContent === 'live';
        const viewers = item.liveStreamingDetails?.concurrentViewers
          ? parseInt(item.liveStreamingDetails.concurrentViewers, 10)
          : null;
        return {
          videoId: item.id,
          found: true,
          isLive,
          title: item.snippet?.title || '',
          description: item.snippet?.description || '',
          channelTitle: item.snippet?.channelTitle || '',
          channelId: item.snippet?.channelId || '',
          viewerCount: viewers,
          embeddable: item.status?.embeddable !== false,
          thumbnail: item.snippet?.thumbnails?.high?.url || '',
          startTime: item.liveStreamingDetails?.actualStartTime || null,
        };
      }
    } catch {}
  }

  return null;
}

// 4. Resolve Active Live Stream for a Channel
export async function resolveLiveStreamForChannel(
  channelId?: string,
  query?: string
): Promise<{ success: boolean; videoId?: string; title?: string; channelTitle?: string } | null> {
  const headers = getAuthHeaders();
  const storedKey = getStoredYouTubeApiKey();

  try {
    const params = new URLSearchParams();
    if (channelId) params.set('channelId', channelId);
    if (query) params.set('q', query);

    const res = await fetch(`/api/youtube/live-stream?${params.toString()}`, { headers });
    if (res.ok) {
      return await res.json();
    }
  } catch {}

  // Direct client fallback
  if (storedKey) {
    try {
      let searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&maxResults=1&key=${encodeURIComponent(
        storedKey
      )}`;
      if (channelId) {
        searchUrl += `&channelId=${encodeURIComponent(channelId)}`;
      } else if (query) {
        searchUrl += `&q=${encodeURIComponent(query)}`;
      }
      const res = await fetch(searchUrl);
      if (res.ok) {
        const data = await res.json();
        const item = data.items?.[0];
        if (item?.id?.videoId) {
          return {
            success: true,
            videoId: item.id.videoId,
            title: item.snippet?.title,
            channelTitle: item.snippet?.channelTitle,
          };
        }
      }
    } catch {}
  }

  return null;
}

// 5. Search for Live Broadcasts on YouTube (e.g. Telugu Live)
export async function searchYouTubeLiveChannels(
  query: string = 'Telugu news live',
  maxResults: number = 12
): Promise<YouTubeLiveSearchResult[]> {
  const headers = getAuthHeaders();
  const storedKey = getStoredYouTubeApiKey();

  try {
    const params = new URLSearchParams({
      q: query,
      maxResults: String(maxResults),
    });
    const res = await fetch(`/api/youtube/search-live?${params.toString()}`, { headers });
    if (res.ok) {
      const data = await res.json();
      if (data.items && data.items.length > 0) {
        return data.items;
      }
    }
  } catch {}

  // Direct client fallback
  if (storedKey) {
    try {
      const directUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&q=${encodeURIComponent(
        query
      )}&maxResults=${maxResults}&key=${encodeURIComponent(storedKey)}`;
      const res = await fetch(directUrl);
      if (res.ok) {
        const data = await res.json();
        return (data.items || [])
          .map((it: any) => ({
            videoId: it.id?.videoId,
            title: it.snippet?.title || '',
            description: it.snippet?.description || '',
            channelTitle: it.snippet?.channelTitle || '',
            channelId: it.snippet?.channelId || '',
            publishedAt: it.snippet?.publishedAt || '',
            thumbnailUrl:
              it.snippet?.thumbnails?.high?.url ||
              it.snippet?.thumbnails?.medium?.url ||
              it.snippet?.thumbnails?.default?.url ||
              '',
          }))
          .filter((it: any) => Boolean(it.videoId));
      }
    } catch {}
  }

  return [];
}

// 6. Formatter for live viewer counts (e.g. 18200 -> "18.2K")
export function formatViewerCount(count: number | null | undefined): string {
  if (!count || count <= 0) return '';
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1)}K`;
  }
  return count.toLocaleString();
}

export interface InAppResolvedStream {
  resolved: boolean;
  streamType: 'hls' | 'youtube' | 'embed' | 'none';
  streamUrl?: string;
  embedUrl?: string;
  videoId?: string;
  title?: string;
  source?: string;
}

let cachedClientTelM3u: { fetchedAt: number; entries: Array<{ name: string; url: string }> } | null = null;

/**
 * Resolves any channel (including blocked web portals or failed HLS/YouTube streams)
 * to a direct in-app playable stream (HLS .m3u8 or verified embeddable YouTube feed).
 */
export async function resolveInAppStream(params: {
  name: string;
  url?: string;
  excludeVideoId?: string;
}): Promise<InAppResolvedStream> {
  const headers = getAuthHeaders();
  const storedKey = getStoredYouTubeApiKey();

  // 1. Try local/server stream resolver endpoint (extracts HLS from web pages, verifies oEmbed, checks YouTube)
  try {
    const qs = new URLSearchParams();
    if (params.name) qs.set('name', params.name);
    if (params.url) qs.set('url', params.url);
    if (params.excludeVideoId) qs.set('excludeVideoId', params.excludeVideoId);

    const res = await fetch(`/api/stream/resolve?${qs.toString()}`, {
      headers,
      signal: AbortSignal.timeout(7000),
    });
    if (res.ok) {
      const data: InAppResolvedStream = await res.json();
      if (data.resolved && data.streamUrl) {
        return data;
      }
    }
  } catch {
    // Fallback below for static deployments (e.g., GitHub Pages)
  }

  // 2. Client-side fallback: check CORS-enabled iptv-org Telugu directory
  try {
    if (!cachedClientTelM3u || Date.now() - cachedClientTelM3u.fetchedAt > 15 * 60 * 1000) {
      const m3uRes = await fetch('https://iptv-org.github.io/iptv/languages/tel.m3u', {
        signal: AbortSignal.timeout(5000),
      });
      if (m3uRes.ok) {
        const text = await m3uRes.text();
        const entries: Array<{ name: string; url: string }> = [];
        let currentName = '';
        for (const raw of text.split('\n')) {
          const line = raw.trim();
          if (line.startsWith('#EXTINF:')) {
            const idx = line.indexOf(',');
            currentName = idx >= 0 ? line.slice(idx + 1).replace(/\([^)]*\)/g, '').trim() : '';
          } else if (line.startsWith('https://') && line.includes('.m3u8')) {
            if (currentName) entries.push({ name: currentName, url: line });
            currentName = '';
          }
        }
        cachedClientTelM3u = { fetchedAt: Date.now(), entries };
      }
    }

    const normTarget = params.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const match = cachedClientTelM3u?.entries.find((e) => {
      const normEntry = e.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      return (
        normEntry === normTarget ||
        (normTarget.length >= 4 && (normEntry.includes(normTarget) || normTarget.includes(normEntry)))
      );
    });
    if (match) {
      return {
        resolved: true,
        streamType: 'hls',
        streamUrl: match.url,
        title: match.name,
        source: 'iptv_org_client',
      };
    }
  } catch {
    // continue
  }

  // 3. Client-side YouTube Data API search fallback if user saved a key
  if (storedKey && params.name) {
    try {
      const directUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&q=${encodeURIComponent(
        `${params.name} Telugu live`
      )}&maxResults=3&key=${encodeURIComponent(storedKey)}`;
      const res = await fetch(directUrl, { signal: AbortSignal.timeout(5000) });
      if (res.ok) {
        const data = await res.json();
        const item = (data.items || []).find(
          (it: any) => it?.id?.videoId && it.id.videoId !== params.excludeVideoId
        );
        if (item?.id?.videoId) {
          const vid = item.id.videoId;
          return {
            resolved: true,
            streamType: 'youtube',
            videoId: vid,
            streamUrl: `https://www.youtube.com/watch?v=${vid}`,
            embedUrl: `https://www.youtube.com/embed/${vid}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`,
            title: item.snippet?.title || params.name,
            source: 'youtube_client_api',
          };
        }
      }
    } catch {
      // ignore
    }
  }

  return { resolved: false, streamType: 'none' };
}

