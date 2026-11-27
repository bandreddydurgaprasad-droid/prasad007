import type { IncomingMessage, ServerResponse } from 'http';
import { searchEmbeddableYouTubeFallback } from './streamResolverServer';

interface YouTubeSearchItem {
  id: {
    videoId?: string;
  };
  snippet: {
    title: string;
    description: string;
    channelTitle: string;
    channelId: string;
    publishedAt: string;
    thumbnails?: {
      default?: { url: string };
      medium?: { url: string };
      high?: { url: string };
    };
  };
}

interface YouTubeVideoItem {
  id: string;
  snippet: {
    title: string;
    description: string;
    channelTitle: string;
    channelId: string;
    publishedAt: string;
    liveBroadcastContent?: 'live' | 'upcoming' | 'none';
    thumbnails?: {
      high?: { url: string };
    };
  };
  liveStreamingDetails?: {
    actualStartTime?: string;
    concurrentViewers?: string;
    activeLiveChatId?: string;
  };
  status?: {
    embeddable?: boolean;
    privacyStatus?: string;
  };
}

export async function handleYouTubeApiRequest(
  req: IncomingMessage,
  res: ServerResponse
): Promise<boolean> {
  const urlString = req.url || '';
  if (!urlString.startsWith('/api/youtube')) {
    return false;
  }

  const url = new URL(urlString, 'http://localhost:3000');
  const pathname = url.pathname;
  
  // Extract API key: check x-youtube-api-key header first, then query param, then environment variable
  const headerKey = (req.headers['x-youtube-api-key'] as string) || '';
  const queryKey = url.searchParams.get('apiKey') || '';
  const envKey = process.env.YOUTUBE_API_KEY || '';
  const apiKey = (headerKey || queryKey || envKey).trim();

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-youtube-api-key');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }

  try {
    // 0. API Validation endpoint
    if (pathname === '/api/youtube/validate') {
      const keyToTest = apiKey;
      if (!keyToTest) {
        res.statusCode = 200;
        res.end(JSON.stringify({ valid: false, message: 'No API key provided to validate.' }));
        return true;
      }

      // Test key by requesting a lightweight public YouTube video check
      const testUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=Ks-_Mh1QhMc&key=${encodeURIComponent(keyToTest)}`;
      const testRes = await fetch(testUrl);
      const testData = await testRes.json();

      if (testRes.ok) {
        res.statusCode = 200;
        res.end(JSON.stringify({ valid: true, message: 'YouTube Data API v3 key verified successfully!' }));
      } else {
        res.statusCode = 200;
        res.end(JSON.stringify({
          valid: false,
          code: testData.error?.code,
          message: testData.error?.message || 'Invalid YouTube Data API key or quota exceeded.',
        }));
      }
      return true;
    }

    // 1. API Status endpoint
    if (pathname === '/api/youtube/status') {
      const isConfigured = Boolean(apiKey && apiKey.length > 0);
      const source = headerKey ? 'client_header' : queryKey ? 'query_param' : envKey ? 'server_env' : 'none';

      res.statusCode = 200;
      res.end(
        JSON.stringify({
          status: 'ok',
          configured: isConfigured,
          source,
          iframeApiActive: true,
          message: isConfigured
            ? `YouTube Data API v3 active (${source === 'server_env' ? 'via server env' : 'via app settings'}).`
            : 'YouTube IFrame Player API active for client playback. Configure YouTube Data API key in Settings or Live Explorer for real-time live discovery & viewer counts.',
        })
      );
      return true;
    }

    // 2. Video Details endpoint (Live status, viewer count, title)
    if (pathname === '/api/youtube/video-details') {
      const videoId = url.searchParams.get('videoId');
      if (!videoId) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Missing videoId query parameter' }));
        return true;
      }

      if (!apiKey) {
        // Graceful fallback when key is not configured
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            videoId,
            isLive: true,
            title: '',
            viewerCount: null,
            channelTitle: '',
            embeddable: true,
            fallback: true,
            message: 'API Key not provided; fallback player enabled',
          })
        );
        return true;
      }

      const ytUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,liveStreamingDetails,status&id=${encodeURIComponent(
        videoId
      )}&key=${apiKey}`;

      const response = await fetch(ytUrl);
      const data = await response.json();

      if (!response.ok) {
        res.statusCode = response.status;
        res.end(
          JSON.stringify({
            error: data.error?.message || 'YouTube API error',
            code: data.error?.code,
          })
        );
        return true;
      }

      const item: YouTubeVideoItem | undefined = data.items?.[0];
      if (!item) {
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            videoId,
            found: false,
            isLive: false,
            message: 'Stream not found or offline',
          })
        );
        return true;
      }

      const isLive = item.snippet?.liveBroadcastContent === 'live';
      const viewers = item.liveStreamingDetails?.concurrentViewers
        ? parseInt(item.liveStreamingDetails.concurrentViewers, 10)
        : null;

      res.statusCode = 200;
      res.end(
        JSON.stringify({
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
        })
      );
      return true;
    }

    // 3. Resolve active Live Stream by Channel ID, Handle or Query
    if (pathname === '/api/youtube/live-stream') {
      const channelId = url.searchParams.get('channelId');
      const query = url.searchParams.get('q') || url.searchParams.get('query');

      if (!apiKey) {
        if (query) {
          const fallbackMatch = await searchEmbeddableYouTubeFallback(`${query} Telugu live`);
          if (fallbackMatch) {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                success: true,
                liveFound: true,
                videoId: fallbackMatch.videoId,
                title: fallbackMatch.title,
                channelTitle: 'YouTube Live',
                fallback: true,
              })
            );
            return true;
          }
        }
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            success: false,
            fallback: true,
            message: 'No active embeddable live stream found right now.',
          })
        );
        return true;
      }

      let searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&maxResults=1&key=${apiKey}`;
      if (channelId) {
        searchUrl += `&channelId=${encodeURIComponent(channelId)}`;
      } else if (query) {
        searchUrl += `&q=${encodeURIComponent(query)}`;
      } else {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Provide channelId or q query parameter' }));
        return true;
      }

      const response = await fetch(searchUrl);
      const data = await response.json();

      if (!response.ok) {
        if (query) {
          const fallbackMatch = await searchEmbeddableYouTubeFallback(`${query} Telugu live`);
          if (fallbackMatch) {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                success: true,
                liveFound: true,
                videoId: fallbackMatch.videoId,
                title: fallbackMatch.title,
                channelTitle: 'YouTube Live',
                fallback: true,
              })
            );
            return true;
          }
        }
        res.statusCode = response.status;
        res.end(
          JSON.stringify({
            error: data.error?.message || 'YouTube Search API error',
          })
        );
        return true;
      }

      const item: YouTubeSearchItem | undefined = data.items?.[0];
      if (!item || !item.id?.videoId) {
        if (query) {
          const fallbackMatch = await searchEmbeddableYouTubeFallback(`${query} Telugu live`);
          if (fallbackMatch) {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                success: true,
                liveFound: true,
                videoId: fallbackMatch.videoId,
                title: fallbackMatch.title,
                channelTitle: 'YouTube Live',
                fallback: true,
              })
            );
            return true;
          }
        }
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            success: false,
            liveFound: false,
            message: 'No active live stream found for this channel',
          })
        );
        return true;
      }

      res.statusCode = 200;
      res.end(
        JSON.stringify({
          success: true,
          liveFound: true,
          videoId: item.id.videoId,
          title: item.snippet.title,
          channelTitle: item.snippet.channelTitle,
          channelId: item.snippet.channelId,
          thumbnailUrl:
            item.snippet.thumbnails?.high?.url ||
            item.snippet.thumbnails?.medium?.url ||
            '',
        })
      );
      return true;
    }

    // 4. Search Live Broadcasts (e.g., Telugu live channels)
    if (pathname === '/api/youtube/search-live') {
      const q = url.searchParams.get('q') || 'Telugu live news';
      const maxResults = Math.min(
        parseInt(url.searchParams.get('maxResults') || '12', 10),
        25
      );

      if (!apiKey) {
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            items: [],
            fallback: true,
            message: 'YOUTUBE_API_KEY required for live stream search.',
          })
        );
        return true;
      }

      const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&q=${encodeURIComponent(
        q
      )}&maxResults=${maxResults}&key=${apiKey}`;

      const response = await fetch(searchUrl);
      const data = await response.json();

      if (!response.ok) {
        res.statusCode = response.status;
        res.end(
          JSON.stringify({
            error: data.error?.message || 'YouTube Live Search error',
          })
        );
        return true;
      }

      const items = (data.items || [])
        .map((it: YouTubeSearchItem) => ({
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
        .filter((it: { videoId?: string }) => Boolean(it.videoId));

      res.statusCode = 200;
      res.end(JSON.stringify({ items, totalResults: items.length }));
      return true;
    }

    // Default 404 for unknown youtube api subpath
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
    return true;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    res.statusCode = 500;
    res.end(JSON.stringify({ error: message }));
    return true;
  }
}
