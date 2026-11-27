import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Star,
  Tv,
  Radio,
  RotateCcw,
  Sparkles,
  Layers,
  X,
  Moon,
  Volume1,
  Minimize2,
  Check,
  Zap,
  Sliders,
  SunMedium,
  Loader2,
  Tv2
} from 'lucide-react';
import Hls from 'hls.js';
import { Channel, Movie, ScreenSizeMode, StreamType } from '../types';
import { soundEffects } from '../utils/sound';
import { generateLogoUrl, extractYouTubeId } from '../data/defaultChannels';
import {
  loadYouTubeIFrameApi,
  fetchLiveVideoDetails,
  resolveLiveStreamForChannel,
  resolveInAppStream,
  formatViewerCount,
  YouTubeLiveStreamDetails,
  YTPlayerInstance,
} from '../services/youtubeService';

interface TVPlayerProps {
  item: Channel | Movie;
  itemType: 'channel' | 'movie';
  channels: Channel[];
  recentChannels?: Channel[];
  previousChannel?: Channel | null;
  autoFullscreen?: boolean;
  initialScreenSize?: ScreenSizeMode;
  onToggleAutoFullscreen?: (enabled: boolean) => void;
  onClose: () => void;
  onMinimize?: () => void;
  onNextChannel?: () => void;
  onPrevChannel?: () => void;
  onRecallChannel?: () => void;
  onSelectChannel?: (channel: Channel) => void;
  onStreamResolved?: (
    channelId: string,
    resolved: { streamType: StreamType; streamUrl: string; embedUrl?: string }
  ) => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
}

export const TVPlayer: React.FC<TVPlayerProps> = ({
  item,
  itemType,
  channels,
  recentChannels = [],
  previousChannel,
  autoFullscreen,
  initialScreenSize,
  onToggleAutoFullscreen,
  onClose,
  onMinimize,
  onNextChannel,
  onPrevChannel,
  onRecallChannel,
  onSelectChannel,
  onStreamResolved,
  onToggleFavorite,
  isFavorite,
}) => {
  const [showControls, setShowControls] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [volumeBoost, setVolumeBoost] = useState<100 | 150 | 200>(100);
  const [aspectRatio, setAspectRatio] = useState<ScreenSizeMode>(() => {
    if (initialScreenSize) return initialScreenSize;
    try {
      const saved = localStorage.getItem('telugu_tv_screen_size_mode_v1');
      return (saved as ScreenSizeMode) || 'auto';
    } catch {
      return 'auto';
    }
  });
  const [isAutoFullscreenActive, setIsAutoFullscreenActive] = useState<boolean>(() => {
    if (autoFullscreen !== undefined) return autoFullscreen;
    try {
      const saved = localStorage.getItem('telugu_tv_auto_fullscreen_v1');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [streamError, setStreamError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [ambilightEnabled, setAmbilightEnabled] = useState(true);

  // Auto Fullscreen Size State & Notifications
  const [sizeFeedback, setSizeFeedback] = useState<string | null>(null);
  const sizeFeedbackTimer = useRef<NodeJS.Timeout | null>(null);
  const [detectedResolution, setDetectedResolution] = useState<{ width: number; height: number } | null>(null);
  const [detectedRatio, setDetectedRatio] = useState<number | null>(null);

  const showSizeToast = (msg: string) => {
    setSizeFeedback(msg);
    if (sizeFeedbackTimer.current) clearTimeout(sizeFeedbackTimer.current);
    sizeFeedbackTimer.current = setTimeout(() => {
      setSizeFeedback(null);
    }, 2800);
  };

  // Sleep Timer State
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);
  const [sleepTimeRemaining, setSleepTimeRemaining] = useState<number | null>(null);
  const [showSleepMenu, setShowSleepMenu] = useState(false);
  const [youtubePrivacyMode, setYoutubePrivacyMode] = useState(false);

  // YouTube API & In-App Stream Resolver State
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytContainerRef = useRef<HTMLDivElement>(null);
  const [ytPlayerReady, setYtPlayerReady] = useState(false);
  const [ytPlaybackQuality, setYtPlaybackQuality] = useState<string>('');
  const [ytErrorCode, setYtErrorCode] = useState<number | null>(null);
  const [ytLiveDetails, setYtLiveDetails] = useState<YouTubeLiveStreamDetails | null>(null);
  const [isResolvingAlternativeLive, setIsResolvingAlternativeLive] = useState(false);
  const [isAutoResolvingStream, setIsAutoResolvingStream] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [resolvedStream, setResolvedStream] = useState<{
    itemId: string;
    streamType: StreamType;
    streamUrl: string;
    embedUrl?: string;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const hlsRetryRef = useRef(0);
  const autoRecoveredIdsRef = useRef<Set<string>>(new Set());
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

  const isChannel = itemType === 'channel';
  const channel = isChannel ? (item as Channel) : null;
  const movie = !isChannel ? (item as Movie) : null;

  const activeOverride = resolvedStream?.itemId === item.id ? resolvedStream : null;
  const effectiveStreamUrl = activeOverride
    ? activeOverride.streamUrl
    : isChannel
    ? channel?.streamUrl || channel?.originalUrl || ''
    : movie?.videoUrl || '';
  const effectiveEmbedUrl = activeOverride
    ? activeOverride.embedUrl || activeOverride.streamUrl
    : isChannel
    ? channel?.embedUrl || channel?.streamUrl || ''
    : movie?.videoUrl || '';

  // Extract YouTube ID if current item is a YouTube live stream or video
  const ytVideoId = useMemo(() => {
    const candidates = [effectiveStreamUrl, effectiveEmbedUrl];
    for (const candidate of candidates) {
      if (candidate) {
        const extracted = extractYouTubeId(candidate);
        if (extracted) return extracted;
      }
    }
    return null;
  }, [effectiveStreamUrl, effectiveEmbedUrl]);

  const effectiveStreamType: StreamType = activeOverride
    ? activeOverride.streamType
    : effectiveStreamUrl.includes('.m3u8')
    ? 'hls'
    : ytVideoId
    ? 'youtube'
    : isChannel
    ? channel?.streamType || 'web'
    : 'web';

  // Auto-hide controls timer
  const resetHideTimer = () => {
    setShowControls(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setShowControls(false);
      setShowSleepMenu(false);
    }, 5000);
  };

  // Activity and keyboard listener inside player
  useEffect(() => {
    resetHideTimer();
    const handleActivity = () => resetHideTimer();
    const handlePlayerKeyDown = (e: KeyboardEvent) => {
      resetHideTimer();
      // Shortcut A: Cycle / Auto Fullscreen Size
      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        cycleAspectRatio();
      }
      // Shortcut F: Toggle Fullscreen
      else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handlePlayerKeyDown);
    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handlePlayerKeyDown);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [item]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      if (sizeFeedbackTimer.current) clearTimeout(sizeFeedbackTimer.current);
    };
  }, []);

  // Automatically request fullscreen on stream launch if autoFullscreen is active
  useEffect(() => {
    if (isAutoFullscreenActive && containerRef.current && !document.fullscreenElement) {
      try {
        containerRef.current.requestFullscreen?.()
          .then(() => setIsFullscreen(true))
          .catch(() => {
            // Handled gracefully if browser denies automatic fullscreen without direct gesture
          });
      } catch {}
    }
  }, [isAutoFullscreenActive, item]);

  // Sleep timer countdown ticker
  useEffect(() => {
    if (sleepTimerMinutes === null) {
      setSleepTimeRemaining(null);
      return;
    }
    setSleepTimeRemaining(sleepTimerMinutes * 60);

    const interval = setInterval(() => {
      setSleepTimeRemaining((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          soundEffects.playBackTone();
          onClose();
          return null;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [sleepTimerMinutes, onClose]);

  // Video stream resolution and aspect ratio detection
  const handleVideoMetadata = (videoEl: HTMLVideoElement) => {
    if (videoEl && videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
      const w = videoEl.videoWidth;
      const h = videoEl.videoHeight;
      const ratio = w / h;
      setDetectedResolution({ width: w, height: h });
      setDetectedRatio(ratio);

      if (aspectRatio === 'auto') {
        const resLabel = h >= 1080 ? '1080p FHD' : h >= 720 ? '720p HD' : `${w}x${h} SD`;
        const fitLabel = ratio <= 1.45 ? 'Auto-Fit Fullscreen (SD Scaled)' : 'Auto-Fit Fullscreen (16:9)';
        showSizeToast(`✨ ${fitLabel} • ${resLabel}`);
      }
    }
  };

  // Reset per-channel playback states when tuning to a new channel/movie
  useEffect(() => {
    setStreamError(false);
    setYtErrorCode(null);
    setUseIframeFallback(false);
    setIsAutoResolvingStream(false);
    hlsRetryRef.current = 0;
  }, [item.id]);

  // Helper to automatically resolve an alternative in-app stream without opening external portals
  const attemptInAppRecovery = async (excludeVideoId?: string): Promise<boolean> => {
    if (isAutoResolvingStream) return false;
    setIsAutoResolvingStream(true);
    try {
      const targetName = isChannel ? channel?.name || '' : movie?.title || '';
      const targetUrl = effectiveStreamUrl || (isChannel ? channel?.originalUrl : movie?.videoUrl);
      const result = await resolveInAppStream({
        name: targetName,
        url: targetUrl,
        excludeVideoId,
      });
      if (
        result.resolved &&
        result.streamUrl &&
        (result.streamType === 'hls' || result.streamType === 'youtube' || result.streamType === 'embed')
      ) {
        const resolvedData = {
          streamType: result.streamType as StreamType,
          streamUrl: result.streamUrl,
          embedUrl: result.embedUrl,
        };
        setResolvedStream({
          itemId: item.id,
          ...resolvedData,
        });
        if (isChannel && onStreamResolved) {
          onStreamResolved(item.id, resolvedData);
        }
        setStreamError(false);
        setYtErrorCode(null);
        setUseIframeFallback(false);
        setReloadKey((k) => k + 1);
        showSizeToast(`Playing ${targetName} directly inside app`);
        return true;
      }
    } catch {
      // ignore
    } finally {
      setIsAutoResolvingStream(false);
    }
    return false;
  };

  // HLS Video initialization if stream is .m3u8
  const videoUrl = effectiveStreamUrl;
  const isHlsStream = effectiveStreamType === 'hls' || videoUrl.includes('.m3u8');

  // If channel/movie is a raw 'web' URL (like a third-party page), resolve it to a direct in-app stream automatically
  useEffect(() => {
    if (effectiveStreamType !== 'web' || isHlsStream || ytVideoId) return;
    if (autoRecoveredIdsRef.current.has(`web:${item.id}`)) return;
    autoRecoveredIdsRef.current.add(`web:${item.id}`);

    let cancelled = false;
    setIsAutoResolvingStream(true);
    setStreamError(false);
    const targetName = isChannel ? channel?.name || '' : movie?.title || '';
    const targetUrl = effectiveStreamUrl || (isChannel ? channel?.originalUrl : movie?.videoUrl);

    resolveInAppStream({ name: targetName, url: targetUrl })
      .then((result) => {
        if (cancelled) return;
        if (
          result.resolved &&
          result.streamUrl &&
          (result.streamType === 'hls' || result.streamType === 'youtube' || result.streamType === 'embed')
        ) {
          const resolvedData = {
            streamType: result.streamType as StreamType,
            streamUrl: result.streamUrl,
            embedUrl: result.embedUrl,
          };
          setResolvedStream({ itemId: item.id, ...resolvedData });
          if (isChannel && onStreamResolved) {
            onStreamResolved(item.id, resolvedData);
          }
          setStreamError(false);
          setReloadKey((k) => k + 1);
        } else {
          setStreamError(true);
        }
      })
      .catch(() => {
        if (!cancelled) setStreamError(true);
      })
      .finally(() => {
        if (!cancelled) setIsAutoResolvingStream(false);
      });

    return () => {
      cancelled = true;
    };
  }, [effectiveStreamType, isHlsStream, ytVideoId, item.id, effectiveStreamUrl]);

  useEffect(() => {
    setStreamError(false);
    hlsRetryRef.current = 0;
    if (isHlsStream && videoRef.current) {
      if (Hls.isSupported()) {
        if (hlsRef.current) {
          hlsRef.current.destroy();
        }
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
        });
        hls.loadSource(videoUrl);
        hls.attachMedia(videoRef.current);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setStreamError(false);
          hlsRetryRef.current = 0;
          videoRef.current?.play().catch(() => {});
        });
        hls.on(Hls.Events.LEVEL_LOADED, () => {
          if (videoRef.current) {
            handleVideoMetadata(videoRef.current);
          }
        });
        hls.on(Hls.Events.ERROR, (_event, data) => {
          // Non-fatal buffering/fragment warnings happen normally on live HLS TV feeds — ignore them
          if (!data.fatal) return;

          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && hlsRetryRef.current < 2) {
            hlsRetryRef.current += 1;
            hls.startLoad();
            return;
          }
          if (data.type === Hls.ErrorTypes.MEDIA_ERROR && hlsRetryRef.current < 2) {
            hlsRetryRef.current += 1;
            hls.recoverMediaError();
            return;
          }

          hls.destroy();
          hlsRef.current = null;

          // Attempt automatic in-app fallback resolution before showing error overlay
          if (!autoRecoveredIdsRef.current.has(`hls:${item.id}`)) {
            autoRecoveredIdsRef.current.add(`hls:${item.id}`);
            attemptInAppRecovery().then((ok) => {
              if (!ok) setStreamError(true);
            });
          } else {
            setStreamError(true);
          }
        });
        hlsRef.current = hls;
      } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
        videoRef.current.src = videoUrl;
        videoRef.current.play().catch(() => {});
      }
    }
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [videoUrl, isHlsStream, reloadKey]);

  const toggleFullscreen = () => {
    soundEffects.playNavTick();
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleNativePiP = async () => {
    soundEffects.playNavTick();
    if (videoRef.current && document.pictureInPictureEnabled) {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
        return;
      } catch {
        // fallback
      }
    }
    if (onMinimize) {
      onMinimize();
    }
  };

  const cycleAspectRatio = () => {
    soundEffects.playNavTick();
    setAspectRatio((prev) => {
      let next: ScreenSizeMode = 'auto';
      if (prev === 'auto') next = 'fill';
      else if (prev === 'fill') next = 'stretch';
      else if (prev === 'stretch') next = '16:9';
      else if (prev === '16:9') next = '4:3';
      else next = 'auto';

      try {
        localStorage.setItem('telugu_tv_screen_size_mode_v1', next);
      } catch {}

      const descriptions: Record<ScreenSizeMode, string> = {
        auto: 'Auto Fullscreen Fit: Detects & fits stream without black bars',
        fill: 'Fill 100%: Zooms & crops to fill all edges with 0 bars',
        stretch: 'Stretch Fullscreen: 100% full screen width & height',
        '16:9': '16:9 Widescreen Standard Fit',
        '4:3': '4:3 Standard Definition Display',
      };
      showSizeToast(descriptions[next]);
      return next;
    });
  };

  const cycleVolumeBoost = () => {
    soundEffects.playNavTick();
    setVolumeBoost((prev) => {
      if (prev === 100) return 150;
      if (prev === 150) return 200;
      return 100;
    });
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case 'auto': {
        // Intelligently choose the fullscreen size:
        // If stream is 4:3 SD (<=1.45), scale to fill screen so there are no black side bars on modern 16:9 TVs
        // If stream is wider/letterboxed (>1.85), slightly scale to eliminate top/bottom bars
        if (detectedRatio !== null) {
          if (detectedRatio <= 1.45) {
            return 'w-full h-full object-cover scale-[1.02]';
          }
          if (detectedRatio > 1.85) {
            return 'w-full h-full object-cover scale-[1.05]';
          }
        }
        // Standard widescreen auto fit
        return 'w-full h-full object-cover sm:object-contain';
      }
      case 'fill':
        return 'w-full h-full object-cover scale-105';
      case 'stretch':
        return 'w-full h-full object-fill';
      case '4:3':
        return 'max-w-[75vw] h-full object-contain mx-auto';
      case '16:9':
      default:
        return 'w-full h-full object-contain';
    }
  };

  const getIframeAspectClass = () => {
    switch (aspectRatio) {
      case 'auto':
        return 'w-full h-full scale-[1.01]';
      case 'fill':
        return 'w-full h-full scale-105';
      case 'stretch':
        return 'w-full h-full';
      case '4:3':
        return 'max-w-[75vw] h-full mx-auto';
      case '16:9':
      default:
        return 'w-full h-full';
    }
  };



  // YouTube IFrame Player API Lifecycle & Live Stream Metadata Sync
  useEffect(() => {
    if (!ytVideoId) {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {}
        ytPlayerRef.current = null;
      }
      setYtPlayerReady(false);
      setYtLiveDetails(null);
      setYtErrorCode(null);
      return;
    }

    let isCancelled = false;
    setYtErrorCode(null);

    // 1. Fetch live stream details (viewer count, real title, live state) via YouTube Data API
    fetchLiveVideoDetails(ytVideoId).then((details) => {
      if (!isCancelled && details) {
        setYtLiveDetails(details);
      }
    });

    // If standard fallback is active, skip YT.Player initialization
    if (useIframeFallback) {
      return () => {
        isCancelled = true;
      };
    }

    // 2. Initialize official YouTube IFrame Player API
    loadYouTubeIFrameApi()
      .then((YT) => {
        if (isCancelled || !ytContainerRef.current) return;

        // Cleanup any stale instance
        if (ytPlayerRef.current) {
          try {
            ytPlayerRef.current.destroy();
          } catch {}
          ytPlayerRef.current = null;
        }

        ytContainerRef.current.innerHTML = '';
        const mountPoint = document.createElement('div');
        mountPoint.className = 'w-full h-full';
        ytContainerRef.current.appendChild(mountPoint);

        const player = new YT.Player(mountPoint, {
          videoId: ytVideoId,
          playerVars: {
            autoplay: 1,
            mute: isMuted ? 1 : 0,
            controls: 0, // Clean TV presentation controlled via TV Remote & OSD
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
            widget_referrer: window.location.href,
          },
          events: {
            onReady: (event) => {
              if (isCancelled) return;
              ytPlayerRef.current = event.target;
              setYtPlayerReady(true);
              setStreamError(false);
              const effectiveVol = Math.min(100, Math.round((volume * volumeBoost) / 100));
              event.target.setVolume(effectiveVol);
              if (isMuted) event.target.mute();
              else event.target.unMute();
              event.target.playVideo();
            },
            onStateChange: (event) => {
              if (isCancelled) return;
              if (event.data === YT.PlayerState.PLAYING) {
                setStreamError(false);
                try {
                  const quality = event.target.getPlaybackQuality();
                  if (quality && quality !== 'unknown') {
                    setYtPlaybackQuality(quality);
                  }
                } catch {}
              }
            },
            onError: (event) => {
              if (isCancelled) return;
              console.warn('[YouTube API Player] Error code:', event.data);
              setYtErrorCode(event.data);
              // Codes 101, 150 = embedding restricted; 100 = video ended/unavailable; 2/5 = playback error
              if ([100, 101, 150, 2, 5].includes(event.data)) {
                if (!autoRecoveredIdsRef.current.has(`yt:${item.id}:${ytVideoId}`)) {
                  autoRecoveredIdsRef.current.add(`yt:${item.id}:${ytVideoId}`);
                  attemptInAppRecovery(ytVideoId).then((ok) => {
                    if (!isCancelled && !ok) {
                      setStreamError(true);
                    }
                  });
                } else {
                  setStreamError(true);
                }
              }
            },
          },
        });
      })
      .catch((err) => {
        console.warn('[YouTube API] IFrame API failed, falling back to standard iframe:', err);
        setUseIframeFallback(true);
      });

    return () => {
      isCancelled = true;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {}
        ytPlayerRef.current = null;
      }
      setYtPlayerReady(false);
    };
  }, [ytVideoId, reloadKey, useIframeFallback]);

  // Synchronize audio volume, mute, and volume boost with YouTube IFrame Player
  useEffect(() => {
    if (ytPlayerRef.current) {
      try {
        const effectiveVol = Math.min(100, Math.round((volume * volumeBoost) / 100));
        ytPlayerRef.current.setVolume(effectiveVol);
        if (isMuted) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
        }
      } catch {}
    }
  }, [volume, volumeBoost, isMuted]);

  // Dynamic In-App Live Stream Auto-Resolver (HLS + YouTube)
  const handleResolveAlternativeLive = async () => {
    if (!isChannel || !channel) return;
    setIsResolvingAlternativeLive(true);
    soundEffects.playNavTick();
    try {
      const recovered = await attemptInAppRecovery(ytVideoId || undefined);
      if (recovered) {
        soundEffects.playSelectChime();
        return;
      }
      const res = await resolveLiveStreamForChannel(undefined, `${channel.name} Telugu live`);
      if (res && res.videoId) {
        soundEffects.playSelectChime();
        const newStreamUrl = `https://www.youtube.com/watch?v=${res.videoId}`;
        const newEmbedUrl = `https://www.youtube.com/embed/${res.videoId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1`;
        setResolvedStream({
          itemId: channel.id,
          streamType: 'youtube',
          streamUrl: newStreamUrl,
          embedUrl: newEmbedUrl,
        });
        if (onStreamResolved) {
          onStreamResolved(channel.id, {
            streamType: 'youtube',
            streamUrl: newStreamUrl,
            embedUrl: newEmbedUrl,
          });
        }
        setStreamError(false);
        setYtErrorCode(null);
        setUseIframeFallback(false);
        setReloadKey((k) => k + 1);
        showSizeToast(`Switched to in-app live stream: ${res.title || channel.name}`);
      } else {
        showSizeToast('No alternative live feed found right now.');
      }
    } catch {
      showSizeToast('Could not locate an alternative in-app stream right now.');
    } finally {
      setIsResolvingAlternativeLive(false);
    }
  };

  // Helper to construct secure, cross-browser compliant embed URL for YouTube or embedded video
  const embedSource = useMemo(() => {
    if (ytVideoId) {
      const host = youtubePrivacyMode ? 'https://www.youtube-nocookie.com' : 'https://www.youtube.com';
      const origin = typeof window !== 'undefined' && window.location.origin ? window.location.origin : '';
      const params = new URLSearchParams({
        autoplay: '1',
        mute: isMuted ? '1' : '0',
        rel: '0',
        modestbranding: '1',
        enablejsapi: '1',
        playsinline: '1',
      });
      if (origin) {
        params.set('origin', origin);
        params.set('widget_referrer', window.location.href);
      }
      return `${host}/embed/${ytVideoId}?${params.toString()}`;
    }
    if (effectiveStreamType === 'embed') {
      return effectiveEmbedUrl || effectiveStreamUrl || '';
    }
    if (!isChannel && movie?.videoUrl && !movie.videoUrl.includes('.m3u8')) {
      return movie.videoUrl;
    }
    return '';
  }, [ytVideoId, youtubePrivacyMode, isMuted, effectiveStreamType, effectiveEmbedUrl, effectiveStreamUrl, isChannel, movie]);

  const brandColor = channel?.logoColor || '#ea580c';

  return (
    <div
      ref={containerRef}
      id="android-tv-player-modal"
      className="fixed inset-0 z-50 bg-black flex items-center justify-center select-none overflow-hidden"
    >
      {/* Dynamic Cinema Ambient Glow (Ambilight Effect) */}
      {ambilightEnabled && (
        <div
          className="absolute inset-0 pointer-events-none opacity-40 blur-3xl transition-all duration-700 -z-10"
          style={{
            background: `radial-gradient(circle at center, ${brandColor} 0%, transparent 70%)`,
          }}
        />
      )}

      {/* Video Content Canvas */}
      <div className="relative w-full h-full flex items-center justify-center bg-neutral-950">
        {isAutoResolvingStream ? (
          <div className="flex flex-col items-center justify-center text-center p-8 animate-fadeIn">
            <Loader2 className="w-12 h-12 text-orange-400 animate-spin mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">
              Tuning Broadcast Inside App...
            </h3>
            <p className="text-xs text-neutral-400 max-w-md">
              Resolving a direct in-app stream for {isChannel ? channel?.name : movie?.title}.
            </p>
          </div>
        ) : isHlsStream ? (
          <video
            key={`hls-video-${reloadKey}`}
            ref={videoRef}
            className={`transition-all duration-300 ${getAspectClass()}`}
            autoPlay
            playsInline
            muted={isMuted}
            controls={false}
            onLoadedMetadata={(e) => handleVideoMetadata(e.currentTarget)}
            onCanPlay={(e) => handleVideoMetadata(e.currentTarget)}
          />
        ) : ytVideoId && !useIframeFallback ? (
          <div className="w-full h-full flex items-center justify-center">
            <div
              key={`yt-api-container-${reloadKey}`}
              ref={ytContainerRef}
              className={`transition-all duration-300 ${getIframeAspectClass()}`}
            />
          </div>
        ) : embedSource ? (
          <div className="w-full h-full flex items-center justify-center">
            <iframe
              key={`${embedSource}-${reloadKey}`}
              src={embedSource}
              title={item.title || (item as Channel).name}
              className={`border-none transition-all duration-300 ${getIframeAspectClass()}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-forms"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <Tv className="w-16 h-16 text-neutral-600 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Preparing In-App Stream</h3>
            <p className="text-xs text-neutral-400 max-w-md mb-4">
              {isChannel ? channel?.name : movie?.title}
            </p>
          </div>
        )}

        {/* Dynamic Auto Fullscreen Size Toast Badge */}
        {sizeFeedback && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-black/85 border border-orange-500/50 text-orange-400 font-mono text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 pointer-events-none transition-all animate-fadeIn">
            <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
            <span>{sizeFeedback}</span>
          </div>
        )}

        {/* In-App Fallback Overlay if stream is temporarily unreachable */}
        {streamError && !isAutoResolvingStream && (
          <div className="absolute inset-0 bg-neutral-950/95 flex flex-col items-center justify-center p-6 text-center z-10 animate-fadeIn">
            <Radio className="w-12 h-12 text-amber-500 mb-3 animate-pulse" />
            <h4 className="text-lg font-bold text-white">
              {ytErrorCode === 101 || ytErrorCode === 150
                ? 'Refreshing Active Broadcast Feed'
                : 'Stream Signal Re-syncing'}
            </h4>
            <p className="text-xs text-neutral-300 max-w-md my-2">
              This channel is kept inside the app player. Retry playback or search for an active live feed right here.
            </p>
            <div className="flex items-center gap-3 mt-4 flex-wrap justify-center max-w-xl">
              <button
                onClick={() => {
                  soundEffects.playSelectChime();
                  setStreamError(false);
                  setReloadKey((k) => k + 1);
                  if (videoRef.current) {
                    videoRef.current.load();
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold shadow-lg transition-transform hover:scale-105"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Stream</span>
              </button>

              {isChannel && (
                <button
                  onClick={handleResolveAlternativeLive}
                  disabled={isResolvingAlternativeLive}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg transition-transform hover:scale-105 font-mono"
                  title="Find an active live stream inside the app"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isResolvingAlternativeLive ? 'animate-spin' : ''}`} />
                  <span>
                    {isResolvingAlternativeLive
                      ? 'Finding Live Stream...'
                      : 'Auto-Find In-App Stream'}
                  </span>
                </button>
              )}

              {ytVideoId && !useIframeFallback && (
                <button
                  onClick={() => {
                    soundEffects.playNavTick();
                    setUseIframeFallback(true);
                    setStreamError(false);
                    setReloadKey((k) => k + 1);
                  }}
                  className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                >
                  Switch to Standard Embed
                </button>
              )}

              {onPrevChannel && (
                <button
                  onClick={() => {
                    soundEffects.playNavTick();
                    onPrevChannel();
                  }}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev CH</span>
                </button>
              )}

              {onNextChannel && (
                <button
                  onClick={() => {
                    soundEffects.playNavTick();
                    onNextChannel();
                  }}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium transition-colors"
                >
                  <span>Next CH</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                onClick={() => {
                  soundEffects.playBackTone();
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
              >
                <Tv2 className="w-3.5 h-3.5" />
                <span>Back to Guide</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 10-foot On-Screen Display (OSD) Overlay */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-8 bg-gradient-to-t from-[#050505]/95 via-transparent to-[#050505]/90 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Top OSD Bar: Channel details, Sleep timer, Controls */}
        <div className="flex items-start justify-between gap-3 pointer-events-auto flex-wrap">
          <div className="flex items-center gap-3 max-w-xl">
            <button
              id="player-back-btn"
              onClick={() => {
                soundEffects.playBackTone();
                onClose();
              }}
              className="p-2.5 rounded-lg bg-[#121212] hover:bg-white/10 text-white border border-white/10 shadow-lg transition-all transform hover:scale-105"
              title="Return to Channel List (Esc)"
            >
              <X className="w-5 h-5" />
            </button>

            {isChannel && channel && (
              <div className="w-12 h-12 rounded-lg bg-[#080808] p-1 border border-white/10 shrink-0 overflow-hidden shadow-md">
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="w-full h-full object-contain rounded-md"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = generateLogoUrl(channel.name, brandColor);
                  }}
                />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                {isChannel && channel && (
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-orange-500 text-black">
                    CH {String(channel.number).padStart(2, '0')}
                  </span>
                )}
                <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
                  {isChannel ? channel?.name : movie?.title}
                </h2>
                <div className="flex items-center gap-1 bg-red-600 px-2 py-0.5 rounded text-[10px] font-bold text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>{isChannel ? (ytVideoId ? 'YOUTUBE LIVE' : 'LIVE HD') : movie?.quality || '4K'}</span>
                </div>
                {ytVideoId && (
                  <div className="flex items-center gap-1.5">
                    {ytLiveDetails?.viewerCount && (
                      <div className="flex items-center gap-1 bg-red-600/20 border border-red-500/40 text-red-300 px-2 py-0.5 rounded text-[10px] font-mono font-bold shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                        <span>{formatViewerCount(ytLiveDetails.viewerCount)} viewers</span>
                      </div>
                    )}
                    {ytPlaybackQuality && (
                      <span className="hidden sm:inline-block bg-white/10 text-white/90 border border-white/10 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">
                        {ytPlaybackQuality.toUpperCase()}
                      </span>
                    )}
                    <span className="hidden md:inline-flex items-center gap-1 bg-neutral-900 border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>YouTube API</span>
                    </span>
                  </div>
                )}
              </div>

              <p className="text-xs text-white/70 mt-1 flex items-center gap-2">
                <span className="text-orange-400 font-semibold font-mono">
                  {isChannel ? channel?.category : movie?.genre}
                </span>
                <span>•</span>
                <span className="truncate max-w-xs sm:max-w-md text-white/50 font-sans">
                  {isChannel
                    ? (channel?.epgCurrent || 'Live Transmission')
                    : `${movie?.year} | Director: ${movie?.director}`}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Settings: Sleep Timer, Aspect, Ambient Glow, PiP, Favorites */}
          <div className="flex items-center gap-1.5 sm:gap-2 relative flex-wrap justify-end">
            {/* In-App Stream Engine Controls */}
            {ytVideoId && (
              <div className="flex items-center gap-1 bg-neutral-900/90 border border-white/10 rounded-lg p-1 shadow-md">
                <button
                  id="yt-mode-toggle-btn"
                  onClick={() => {
                    soundEffects.playNavTick();
                    setYoutubePrivacyMode(!youtubePrivacyMode);
                  }}
                  className={`px-2 py-1.5 rounded-md text-[10px] font-mono transition-all ${
                    youtubePrivacyMode
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold'
                      : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
                  title={
                    youtubePrivacyMode
                      ? 'Using Privacy Host (youtube-nocookie.com). Click to switch to Standard.'
                      : 'Using Standard Host (youtube.com). Click to switch to Privacy.'
                  }
                >
                  {youtubePrivacyMode ? 'Privacy' : 'Standard'}
                </button>
                <button
                  id="stream-reload-btn"
                  onClick={() => {
                    soundEffects.playSelectChime();
                    setStreamError(false);
                    setReloadKey(k => k + 1);
                  }}
                  className="px-2 py-1.5 rounded-md bg-white/5 hover:bg-white/15 text-white/90 text-xs font-medium transition-all flex items-center gap-1"
                  title="Reload In-App Stream"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span className="hidden sm:inline">Reload</span>
                </button>
              </div>
            )}
            {/* Sleep Timer Indicator & Toggle */}
            <div className="relative">
              <button
                id="player-sleep-btn"
                onClick={() => {
                  soundEffects.playNavTick();
                  setShowSleepMenu(!showSleepMenu);
                }}
                className={`flex items-center gap-1 px-2.5 py-2 rounded-md border text-xs font-mono font-bold transition-all ${
                  sleepTimerMinutes !== null
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-[#121212] hover:bg-white/10 text-white border-white/10'
                }`}
                title="Sleep Timer"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>
                  {sleepTimeRemaining !== null
                    ? `${Math.floor(sleepTimeRemaining / 60)}m`
                    : 'Sleep'}
                </span>
              </button>

              {/* Sleep Menu Dropdown */}
              {showSleepMenu && (
                <div className="absolute top-full right-0 mt-2 w-44 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl p-2 z-50 animate-fadeIn space-y-1">
                  <div className="px-2 py-1 text-[10px] font-mono text-white/50 uppercase font-bold">
                    Sleep Timer
                  </div>
                  {[
                    { label: 'Off', val: null },
                    { label: '15 Minutes', val: 15 },
                    { label: '30 Minutes', val: 30 },
                    { label: '45 Minutes', val: 45 },
                    { label: '60 Minutes', val: 60 },
                    { label: '90 Minutes', val: 90 },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        soundEffects.playSelectChime();
                        setSleepTimerMinutes(opt.val);
                        setShowSleepMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        sleepTimerMinutes === opt.val
                          ? 'bg-orange-500 text-black font-bold'
                          : 'text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {sleepTimerMinutes === opt.val && <Check className="w-3 h-3" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cinema Ambient Glow Toggle */}
            <button
              id="player-ambilight-btn"
              onClick={() => {
                soundEffects.playNavTick();
                setAmbilightEnabled(!ambilightEnabled);
              }}
              className={`p-2.5 rounded-md border transition-all ${
                ambilightEnabled
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/50'
                  : 'bg-[#121212] hover:bg-white/10 text-white/50 border-white/10'
              }`}
              title="Cinema Ambient Glow (Ambilight)"
            >
              <SunMedium className="w-4 h-4" />
            </button>

            {/* Picture-in-Picture / Floating Mini-Player */}
            {onMinimize && (
              <button
                id="player-pip-btn"
                onClick={handleNativePiP}
                className="p-2.5 rounded-md bg-[#121212] hover:bg-white/10 text-white border border-white/10 transition-all"
                title="Mini-Player / Picture-in-Picture"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            )}

            {/* Display Size & Auto Fullscreen Fit Selector */}
            <button
              id="player-aspect-btn"
              onClick={cycleAspectRatio}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md border text-xs font-mono font-bold transition-all ${
                aspectRatio === 'auto'
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/40 shadow-sm'
                  : 'bg-[#121212] hover:bg-white/10 text-white border-white/10'
              }`}
              title="Display Size: Auto Fullscreen Fit / Fill / Stretch / 16:9 / 4:3 (Shortcut: A)"
            >
              {aspectRatio === 'auto' ? (
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              ) : (
                <Layers className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline uppercase">
                {aspectRatio === 'auto' ? 'AUTO FIT' : aspectRatio}
              </span>
            </button>

            {/* Auto-Fullscreen on Channel Select Toggle */}
            <button
              id="player-auto-fullscreen-toggle-btn"
              onClick={() => {
                soundEffects.playNavTick();
                const next = !isAutoFullscreenActive;
                setIsAutoFullscreenActive(next);
                try {
                  localStorage.setItem('telugu_tv_auto_fullscreen_v1', JSON.stringify(next));
                } catch {}
                if (onToggleAutoFullscreen) onToggleAutoFullscreen(next);
                showSizeToast(next ? 'Auto-Fullscreen: Enabled on Channel Select' : 'Auto-Fullscreen: Disabled');
              }}
              className={`flex items-center gap-1 px-2.5 py-2 rounded-md border text-xs font-mono font-bold transition-all ${
                isAutoFullscreenActive
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/40'
                  : 'bg-[#121212] hover:bg-white/10 text-white/50 border-white/10'
              }`}
              title="Auto-enter Fullscreen when tuning channels"
            >
              <Maximize className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px]">
                {isAutoFullscreenActive ? 'AUTO FS: ON' : 'AUTO FS: OFF'}
              </span>
            </button>

            {/* Favorites Button */}
            <button
              id="player-fav-btn"
              onClick={() => {
                soundEffects.playSelectChime();
                onToggleFavorite();
              }}
              className={`p-2.5 rounded-md border transition-all ${
                isFavorite
                  ? 'bg-orange-500 text-black border-orange-500'
                  : 'bg-[#121212] hover:bg-white/10 text-white border-white/10'
              }`}
              title="Add to Favorites"
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            {/* Fullscreen Button */}
            <button
              id="player-fullscreen-btn"
              onClick={toggleFullscreen}
              className={`p-2.5 rounded-md border transition-all ${
                isFullscreen
                  ? 'bg-orange-500 text-black border-orange-500 shadow-md'
                  : 'bg-[#121212] hover:bg-white/10 text-white border-white/10'
              }`}
              title="Toggle Fullscreen (Shortcut: F)"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Bottom OSD Bar: Quick Channel Surfer & Playback Controls */}
        <div className="space-y-3 pointer-events-auto">
          {/* In-App Live Stream notice when YouTube stream is active */}
          {ytVideoId && (
            <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-neutral-900/90 border border-white/10 text-xs text-white/80 backdrop-blur-md shadow-lg flex-wrap sm:flex-nowrap">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                <span className="text-[11px] sm:text-xs truncate">
                  {ytLiveDetails?.title ? (
                    <>
                      <strong className="text-white font-semibold">{ytLiveDetails.title}</strong>
                      <span className="text-white/50 ml-1.5">• YouTube Live Stream</span>
                    </>
                  ) : (
                    'YouTube Live API Stream Active. Synchronized Full HD playback directly inside the app.'
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {isChannel && (
                  <button
                    onClick={handleResolveAlternativeLive}
                    disabled={isResolvingAlternativeLive}
                    className="px-2.5 py-1 rounded bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 font-medium text-[11px] flex items-center gap-1 transition-colors"
                    title="Find latest live transmission inside the app"
                  >
                    <Sparkles className="w-3 h-3 text-red-400" />
                    <span>{isResolvingAlternativeLive ? 'Checking...' : 'Resolve Live'}</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    soundEffects.playSelectChime();
                    setStreamError(false);
                    setReloadKey((k) => k + 1);
                  }}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-medium text-[11px] flex items-center gap-1 transition-colors"
                  title="Refresh In-App Feed"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Refresh Feed</span>
                </button>
              </div>
            </div>
          )}

          {/* Bottom Action Bar */}
          <div className="flex items-center justify-between gap-3 bg-[#080808]/95 border border-white/10 backdrop-blur-md rounded-xl px-4 sm:px-6 py-2.5 shadow-2xl flex-wrap">
            <div className="flex items-center gap-2">
              {onPrevChannel && (
                <button
                  id="player-prev-ch-btn"
                  onClick={() => {
                    soundEffects.playNavTick();
                    onPrevChannel();
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#121212] hover:bg-white/10 text-white border border-white/10 text-xs font-mono font-bold"
                  title="Previous Channel (PageUp / Down)"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev CH</span>
                </button>
              )}

              {/* Recall / Previous Channel Button */}
              {isChannel && onRecallChannel && previousChannel && (
                <button
                  id="player-recall-btn"
                  onClick={onRecallChannel}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-mono font-bold"
                  title={`Recall CH ${previousChannel.number}: ${previousChannel.name} (Shortcut: Q)`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Recall [Q]</span>
                </button>
              )}

              {onNextChannel && (
                <button
                  id="player-next-ch-btn"
                  onClick={() => {
                    soundEffects.playNavTick();
                    onNextChannel();
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#121212] hover:bg-white/10 text-white border border-white/10 text-xs font-mono font-bold"
                  title="Next Channel (PageDown / Up)"
                >
                  <span>Next CH</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Volume, Boost & Audio Controls */}
            <div className="flex items-center gap-2">
              <button
                id="player-mute-btn"
                onClick={() => {
                  soundEffects.playNavTick();
                  setIsMuted(!isMuted);
                }}
                className="p-1.5 rounded-md text-white/70 hover:text-white"
                title="Mute / Unmute"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-orange-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setVolume(val);
                  setIsMuted(val === 0);
                  if (videoRef.current) videoRef.current.volume = val / 100;
                }}
                className="w-16 sm:w-24 accent-orange-500 cursor-pointer"
              />

              {/* Volume Boost Toggle */}
              <button
                id="player-vol-boost-btn"
                onClick={cycleVolumeBoost}
                className={`px-2 py-1 rounded text-[10px] font-mono font-bold border transition-all ${
                  volumeBoost > 100
                    ? 'bg-orange-500 text-black border-orange-400 shadow'
                    : 'bg-[#121212] text-white/60 border-white/10 hover:text-white'
                }`}
                title="Boost audio volume for quiet regional broadcasts"
              >
                {volumeBoost}%
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
