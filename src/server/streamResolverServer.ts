import type { IncomingMessage, ServerResponse } from 'http';

interface ResolvedStreamResult {
  resolved: boolean;
  streamType: 'hls' | 'youtube' | 'embed' | 'none';
  streamUrl?: string;
  embedUrl?: string;
  videoId?: string;
  title?: string;
  source?: string;
  message?: string;
}

interface CachedPlaylistEntry {
  name: string;
  url: string;
}

let cachedTelM3u: { fetchedAt: number; entries: CachedPlaylistEntry[] } | null = null;
const PLAYLIST_CACHE_TTL_MS = 15 * 60 * 1000;

function normalizeName(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]/g, '');
}

async function fetchIptvOrgTeluguEntries(): Promise<CachedPlaylistEntry[]> {
  if (cachedTelM3u && Date.now() - cachedTelM3u.fetchedAt < PLAYLIST_CACHE_TTL_MS) {
    return cachedTelM3u.entries;
  }

  try {
    const res = await fetch('https://iptv-org.github.io/iptv/languages/tel.m3u', {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return cachedTelM3u?.entries || [];

    const text = await res.text();
    const lines = text.split('\n');
    const entries: CachedPlaylistEntry[] = [];
    let currentName = '';

    for (const raw of lines) {
      const line = raw.trim();
      if (line.startsWith('#EXTINF:')) {
        const commaIdx = line.indexOf(',');
        currentName = commaIdx >= 0 ? line.slice(commaIdx + 1).replace(/\([^)]*\)/g, '').trim() : '';
      } else if (line.startsWith('https://') && line.includes('.m3u8')) {
        if (currentName) {
          entries.push({ name: currentName, url: line });
        }
        currentName = '';
      }
    }

    cachedTelM3u = { fetchedAt: Date.now(), entries };
    return entries;
  } catch {
    return cachedTelM3u?.entries || [];
  }
}

async function isUrlPlayableHls(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      signal: AbortSignal.timeout(4500),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function isYouTubeVideoEmbeddable(videoId: string): Promise<{ ok: boolean; title?: string }> {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${videoId}`
    )}&format=json`;
    const res = await fetch(oembedUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return { ok: false };
    const data = (await res.json()) as { title?: string };
    return { ok: true, title: data.title };
  } catch {
    return { ok: false };
  }
}

export async function searchEmbeddableYouTubeFallback(
  query: string,
  excludeVideoId?: string
): Promise<{ videoId: string; title: string } | null> {
  try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const res = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;

    const html = await res.text();
    const matches = Array.from(html.matchAll(/"videoId":"([a-zA-Z0-9_-]{11})"/g)).map((m) => m[1]);
    const uniqueIds = Array.from(new Set(matches)).filter((id) => id !== excludeVideoId).slice(0, 8);

    for (const vid of uniqueIds) {
      const check = await isYouTubeVideoEmbeddable(vid);
      if (check.ok) {
        return { videoId: vid, title: check.title || query };
      }
    }
    return null;
  } catch {
    return null;
  }
}

async function tryExtractStreamFromWebPage(pageUrl: string): Promise<ResolvedStreamResult | null> {
  try {
    const res = await fetch(pageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(5500),
    });

    if (!res.ok) return null;

    const xFrame = (res.headers.get('x-frame-options') || '').toLowerCase();
    const csp = (res.headers.get('content-security-policy') || '').toLowerCase();
    const html = await res.text();

    // Look for embedded HLS .m3u8 URLs (handles JSON-escaped slashes \/)
    const unescapedHtml = html.replace(/\\\//g, '/');
    const hlsMatches = unescapedHtml.match(/https?:\/\/[^\s"'<>\\]+\.m3u8(?:\?[^\s"'<>\\]*)?/gi) || [];
    for (const candidate of hlsMatches) {
      const clean = candidate.replace(/["'\\]+$/, '');
      if (await isUrlPlayableHls(clean)) {
        return {
          resolved: true,
          streamType: 'hls',
          streamUrl: clean,
          source: 'page_hls_extract',
        };
      }
    }

    // Look for embedded YouTube URLs
    const ytMatch = unescapedHtml.match(/youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{11})/i);
    if (ytMatch && ytMatch[1]) {
      const check = await isYouTubeVideoEmbeddable(ytMatch[1]);
      if (check.ok) {
        return {
          resolved: true,
          streamType: 'youtube',
          videoId: ytMatch[1],
          streamUrl: `https://www.youtube.com/watch?v=${ytMatch[1]}`,
          embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`,
          title: check.title,
          source: 'page_youtube_extract',
        };
      }
    }

    // Check if the webpage itself allows iframe embedding
    const blocksFraming =
      xFrame.includes('deny') ||
      xFrame.includes('sameorigin') ||
      (csp.includes('frame-ancestors') && !csp.includes('frame-ancestors *'));

    if (!blocksFraming && res.status === 200) {
      return {
        resolved: true,
        streamType: 'embed',
        streamUrl: pageUrl,
        embedUrl: pageUrl,
        source: 'embeddable_page',
      };
    }

    return null;
  } catch {
    return null;
  }
}

export async function handleStreamResolverRequest(
  req: IncomingMessage,
  res: ServerResponse
): Promise<boolean> {
  const urlString = req.url || '';
  if (!urlString.startsWith('/api/stream')) {
    return false;
  }

  const parsedUrl = new URL(urlString, 'http://localhost:3000');
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-youtube-api-key');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }

  if (parsedUrl.pathname !== '/api/stream/resolve') {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
    return true;
  }

  const targetUrl = (parsedUrl.searchParams.get('url') || '').trim();
  const channelName = (parsedUrl.searchParams.get('name') || '').trim();
  const excludeVideoId = (parsedUrl.searchParams.get('excludeVideoId') || '').trim();
  const headerKey = (req.headers['x-youtube-api-key'] as string) || '';
  const apiKey = (headerKey || process.env.YOUTUBE_API_KEY || '').trim();

  try {
    // 1. If a webpage URL was passed (non-YouTube, non-HLS), try extracting a stream directly from it
    if (targetUrl && targetUrl.startsWith('http') && !targetUrl.includes('.m3u8') && !targetUrl.includes('youtube.com') && !targetUrl.includes('youtu.be')) {
      const extracted = await tryExtractStreamFromWebPage(targetUrl);
      if (extracted) {
        res.statusCode = 200;
        res.end(JSON.stringify(extracted));
        return true;
      }
    }

    // 2. Try matching channel name in live iptv-org Telugu HLS directory
    if (channelName) {
      const normTarget = normalizeName(channelName);
      const entries = await fetchIptvOrgTeluguEntries();
      const matched = entries.find((e) => {
        const normEntry = normalizeName(e.name);
        return (
          normEntry === normTarget ||
          (normTarget.length >= 4 && (normEntry.includes(normTarget) || normTarget.includes(normEntry)))
        );
      });

      if (matched && (await isUrlPlayableHls(matched.url))) {
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            resolved: true,
            streamType: 'hls',
            streamUrl: matched.url,
            title: matched.name,
            source: 'iptv_org_telugu',
          } satisfies ResolvedStreamResult)
        );
        return true;
      }
    }

    // 3. Try YouTube Data API v3 live search if API key is configured
    const searchQuery = channelName ? `${channelName} Telugu live` : 'Telugu live TV';
    if (apiKey) {
      try {
        const apiSearchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&q=${encodeURIComponent(
          searchQuery
        )}&maxResults=5&key=${encodeURIComponent(apiKey)}`;
        const ytRes = await fetch(apiSearchUrl, { signal: AbortSignal.timeout(5000) });
        if (ytRes.ok) {
          const ytData = (await ytRes.json()) as {
            items?: Array<{ id?: { videoId?: string }; snippet?: { title?: string } }>;
          };
          for (const item of ytData.items || []) {
            const vid = item.id?.videoId;
            if (!vid || vid === excludeVideoId) continue;
            const check = await isYouTubeVideoEmbeddable(vid);
            if (check.ok) {
              res.statusCode = 200;
              res.end(
                JSON.stringify({
                  resolved: true,
                  streamType: 'youtube',
                  videoId: vid,
                  streamUrl: `https://www.youtube.com/watch?v=${vid}`,
                  embedUrl: `https://www.youtube.com/embed/${vid}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`,
                  title: item.snippet?.title || check.title,
                  source: 'youtube_data_api',
                } satisfies ResolvedStreamResult)
              );
              return true;
            }
          }
        }
      } catch {
        // fallback below
      }
    }

    // 4. Fallback to public YouTube search + oEmbed verification (works with zero API keys)
    const ytFallback = await searchEmbeddableYouTubeFallback(searchQuery, excludeVideoId);
    if (ytFallback) {
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          resolved: true,
          streamType: 'youtube',
          videoId: ytFallback.videoId,
          streamUrl: `https://www.youtube.com/watch?v=${ytFallback.videoId}`,
          embedUrl: `https://www.youtube.com/embed/${ytFallback.videoId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`,
          title: ytFallback.title,
          source: 'youtube_oembed_verified',
        } satisfies ResolvedStreamResult)
      );
      return true;
    }

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        resolved: false,
        streamType: 'none',
        message: 'No alternative playable in-app stream could be resolved right now.',
      } satisfies ResolvedStreamResult)
    );
    return true;
  } catch (err) {
    res.statusCode = 500;
    res.end(
      JSON.stringify({
        resolved: false,
        streamType: 'none',
        message: err instanceof Error ? err.message : 'Stream resolver failed',
      })
    );
    return true;
  }
}
