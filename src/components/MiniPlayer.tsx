import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Star, Radio, Loader2 } from 'lucide-react';
import Hls from 'hls.js';
import { Channel, Movie, StreamType } from '../types';
import { soundEffects } from '../utils/sound';
import { extractYouTubeId } from '../data/defaultChannels';
import { resolveInAppStream } from '../services/youtubeService';

interface MiniPlayerProps {
  item: Channel | Movie;
  itemType: 'channel' | 'movie';
  onMaximize: () => void;
  onClose: () => void;
  onNextChannel?: () => void;
  onPrevChannel?: () => void;
  onToggleFavorite?: () => void;
  isFavorite: boolean;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  item,
  itemType,
  onMaximize,
  onClose,
  onNextChannel,
  onPrevChannel,
  onToggleFavorite,
  isFavorite,
}) => {
  const isChannel = itemType === 'channel';
  const channel = isChannel ? (item as Channel) : null;
  const movie = !isChannel ? (item as Movie) : null;

  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const resolvedIdsRef = useRef<Set<string>>(new Set());
  const [resolved, setResolved] = useState<{
    itemId: string;
    streamType: StreamType;
    streamUrl: string;
    embedUrl?: string;
  } | null>(null);
  const [isResolving, setIsResolving] = useState(false);

  const activeOverride = resolved?.itemId === item.id ? resolved : null;
  const effectiveUrl = activeOverride
    ? activeOverride.streamUrl
    : isChannel
    ? channel?.streamUrl || channel?.originalUrl || ''
    : movie?.videoUrl || '';

  const ytVideoId = useMemo(() => {
    const urlCandidates = [
      effectiveUrl,
      activeOverride?.embedUrl,
      isChannel ? channel?.embedUrl : undefined,
    ];
    for (const c of urlCandidates) {
      if (c) {
        const id = extractYouTubeId(c);
        if (id) return id;
      }
    }
    return null;
  }, [effectiveUrl, activeOverride, isChannel, channel]);

  const effectiveType: StreamType = activeOverride
    ? activeOverride.streamType
    : effectiveUrl.includes('.m3u8')
    ? 'hls'
    : ytVideoId
    ? 'youtube'
    : isChannel
    ? channel?.streamType || 'web'
    : 'web';

  const isHls = effectiveType === 'hls' || effectiveUrl.includes('.m3u8');

  // Auto-resolve any unparsed web stream inside MiniPlayer
  useEffect(() => {
    if (effectiveType !== 'web' || isHls || ytVideoId) return;
    if (resolvedIdsRef.current.has(item.id)) return;
    resolvedIdsRef.current.add(item.id);

    let cancelled = false;
    setIsResolving(true);
    resolveInAppStream({
      name: isChannel ? channel?.name || '' : movie?.title || '',
      url: effectiveUrl,
    })
      .then((res) => {
        if (cancelled) return;
        if (
          res.resolved &&
          res.streamUrl &&
          (res.streamType === 'hls' || res.streamType === 'youtube' || res.streamType === 'embed')
        ) {
          setResolved({
            itemId: item.id,
            streamType: res.streamType,
            streamUrl: res.streamUrl,
            embedUrl: res.embedUrl,
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsResolving(false);
      });

    return () => {
      cancelled = true;
    };
  }, [effectiveType, isHls, ytVideoId, item.id, effectiveUrl, isChannel, channel, movie]);

  // HLS playback via hls.js for cross-browser compatibility
  useEffect(() => {
    if (!isHls || !effectiveUrl || !videoRef.current) return;

    if (Hls.isSupported()) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(effectiveUrl);
      hls.attachMedia(videoRef.current);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        videoRef.current?.play().catch(() => {});
      });
      hls.on(Hls.Events.ERROR, (_ev, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          hls.startLoad();
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError();
        }
      });
      hlsRef.current = hls;
    } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
      videoRef.current.src = effectiveUrl;
      videoRef.current.play().catch(() => {});
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [isHls, effectiveUrl]);

  const embedSource = useMemo(() => {
    if (ytVideoId) {
      const origin = typeof window !== 'undefined' && window.location.origin ? window.location.origin : '';
      const params = new URLSearchParams({
        autoplay: '1',
        mute: '0',
        rel: '0',
        modestbranding: '1',
        playsinline: '1',
      });
      if (origin) params.set('origin', origin);
      return `https://www.youtube.com/embed/${ytVideoId}?${params.toString()}`;
    }
    if (effectiveType === 'embed') {
      return activeOverride?.embedUrl || channel?.embedUrl || effectiveUrl;
    }
    if (!isChannel && movie?.videoUrl && !movie.videoUrl.includes('.m3u8')) {
      return movie.videoUrl;
    }
    return '';
  }, [ytVideoId, effectiveType, activeOverride, channel, effectiveUrl, isChannel, movie]);

  return (
    <div
      id="android-tv-mini-player"
      className="fixed bottom-20 sm:bottom-6 right-4 z-40 w-80 sm:w-96 bg-[#0a0a0a] border border-orange-500/30 rounded-2xl shadow-2xl shadow-black/90 overflow-hidden flex flex-col animate-slideUp transition-all select-none ring-1 ring-white/10"
    >
      {/* Mini Player Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#121212] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
          {isChannel && channel && (
            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-orange-500 text-black shrink-0">
              CH {String(channel.number).padStart(2, '0')}
            </span>
          )}
          <span className="text-xs font-bold text-white truncate">
            {isChannel ? channel?.name : movie?.title}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            id="mini-player-btn-maximize"
            onClick={() => {
              soundEffects.playSelectChime();
              onMaximize();
            }}
            className="p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            title="Expand to Full Player"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            id="mini-player-btn-close"
            onClick={() => {
              soundEffects.playBackTone();
              onClose();
            }}
            className="p-1 rounded-md text-white/70 hover:text-red-400 hover:bg-white/10 transition-colors"
            title="Close Player"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mini Video Frame */}
      <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
        {isResolving ? (
          <div className="flex flex-col items-center justify-center text-center p-4">
            <Loader2 className="w-6 h-6 text-orange-400 animate-spin mb-1" />
            <span className="text-xs text-neutral-400">Tuning In-App Stream...</span>
          </div>
        ) : isHls ? (
          <video
            ref={videoRef}
            className="w-full h-full object-contain"
            autoPlay
            playsInline
            controls={false}
          />
        ) : embedSource ? (
          <iframe
            src={embedSource}
            title={item.title || (item as Channel).name}
            className="w-full h-full border-none pointer-events-auto"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-4">
            <Radio className="w-8 h-8 text-neutral-600 mb-1" />
            <span className="text-xs text-neutral-400">Playing Live Stream Inside App</span>
          </div>
        )}
      </div>

      {/* Mini Player Bottom Controls */}
      <div className="px-3 py-2 bg-[#0e0e0e] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1">
          {onPrevChannel && (
            <button
              onClick={() => {
                soundEffects.playNavTick();
                onPrevChannel();
              }}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors"
              title="Previous Channel"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          )}
          {onNextChannel && (
            <button
              onClick={() => {
                soundEffects.playNavTick();
                onNextChannel();
              }}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors"
              title="Next Channel"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
          {onToggleFavorite && (
            <button
              onClick={() => {
                soundEffects.playSelectChime();
                onToggleFavorite();
              }}
              className={`p-1.5 rounded transition-colors ${
                isFavorite ? 'text-orange-400 bg-orange-500/10' : 'text-white/60 hover:text-white bg-white/5'
              }`}
              title="Favorite"
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
