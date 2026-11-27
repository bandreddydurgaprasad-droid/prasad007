import React, { useState, useEffect } from 'react';
import {
  Search,
  Tv,
  Radio,
  Play,
  Plus,
  Check,
  Sparkles,
  ExternalLink,
  X,
  RefreshCw,
  Key,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import {
  searchYouTubeLiveChannels,
  getYouTubeApiStatus,
  getStoredYouTubeApiKey,
  setStoredYouTubeApiKey,
  removeStoredYouTubeApiKey,
  validateYouTubeApiKey,
  YouTubeLiveSearchResult,
  YouTubeApiStatus,
} from '../services/youtubeService';
import { Channel } from '../types';
import { soundEffects } from '../utils/sound';

interface YouTubeLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayLiveStream?: (channel: Channel) => void;
  onTuneLiveStream?: (streamUrl: string, title: string) => void;
  onAddChannel: (channel: Channel) => void;
  existingChannels?: Channel[];
}

const PRESET_QUERIES = [
  { label: 'Telugu News Live', query: 'Telugu news live' },
  { label: 'Telugu Devotional Live', query: 'Telugu devotional live bhakthi' },
  { label: 'Telugu Music Live', query: 'Telugu live music songs 24/7' },
  { label: 'Telugu Cinema Live', query: 'Telugu movies cinema live' },
  { label: 'Global Live News', query: 'Live news english broadcast' },
];

export const YouTubeLiveModal: React.FC<YouTubeLiveModalProps> = ({
  isOpen,
  onClose,
  onPlayLiveStream,
  onTuneLiveStream,
  onAddChannel,
  existingChannels = [],
}) => {
  const [searchQuery, setSearchQuery] = useState('Telugu news live');
  const [results, setResults] = useState<YouTubeLiveSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<YouTubeApiStatus | null>(null);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const [hasSearched, setHasSearched] = useState(false);

  // API Key management state
  const [isKeyPanelOpen, setIsKeyPanelOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showKeyPassword, setShowKeyPassword] = useState(false);
  const [isVerifyingKey, setIsVerifyingKey] = useState(false);
  const [keyValidationMessage, setKeyValidationMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      const stored = getStoredYouTubeApiKey();
      setApiKeyInput(stored);
      refreshStatus();
      performSearch(searchQuery);
    }
  }, [isOpen]);

  const refreshStatus = async () => {
    try {
      const status = await getYouTubeApiStatus();
      setApiStatus(status);
    } catch {}
  };

  const handleSaveAndVerifyKey = async () => {
    const key = apiKeyInput.trim();
    if (!key) {
      removeStoredYouTubeApiKey();
      setKeyValidationMessage({ type: 'info', text: 'API Key removed. Standby mode active.' });
      refreshStatus();
      return;
    }

    setIsVerifyingKey(true);
    setKeyValidationMessage(null);
    soundEffects.playNavTick();

    try {
      const res = await validateYouTubeApiKey(key);
      if (res.valid) {
        setStoredYouTubeApiKey(key);
        setKeyValidationMessage({
          type: 'success',
          text: res.message || 'YouTube Data API v3 key verified and saved!',
        });
        soundEffects.playSelectChime();
        await refreshStatus();
        performSearch(searchQuery);
      } else {
        setKeyValidationMessage({
          type: 'error',
          text: res.message || 'Invalid YouTube API key. Please check Google Cloud credentials.',
        });
      }
    } catch (err) {
      setKeyValidationMessage({
        type: 'error',
        text: 'Failed to verify key. Check network connection.',
      });
    } finally {
      setIsVerifyingKey(false);
    }
  };

  const handleClearKey = () => {
    soundEffects.playBackTone();
    removeStoredYouTubeApiKey();
    setApiKeyInput('');
    setKeyValidationMessage({ type: 'info', text: 'API key cleared.' });
    refreshStatus();
  };

  const performSearch = async (queryToSearch: string) => {
    if (!queryToSearch.trim()) return;
    setIsLoading(true);
    setHasSearched(true);
    soundEffects.playNavTick();

    try {
      const items = await searchYouTubeLiveChannels(queryToSearch, 16);
      setResults(items);
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const createChannelObject = (item: YouTubeLiveSearchResult): Channel => {
    const cleanTitle = item.channelTitle || item.title || 'YouTube Live';
    const cleanUrl = `https://www.youtube.com/watch?v=${item.videoId}`;
    const nextNumber = existingChannels.length > 0 
      ? Math.max(...existingChannels.map((c) => c.number || 0)) + 1 
      : 101;

    return {
      id: `yt-live-${item.videoId}`,
      number: nextNumber,
      name: cleanTitle.length > 32 ? cleanTitle.slice(0, 32) : cleanTitle,
      originalUrl: cleanUrl,
      streamType: 'youtube',
      streamUrl: cleanUrl,
      embedUrl: `https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&enablejsapi=1`,
      category: 'News',
      logo: item.thumbnailUrl || `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`,
      logoColor: '#DC2626',
      quality: 'HD',
      isFavorite: false,
      language: 'Telugu',
      description: item.description || item.title,
    };
  };

  const handleTune = (item: YouTubeLiveSearchResult) => {
    soundEffects.playSelectChime();
    const channelObj = createChannelObject(item);
    
    if (onPlayLiveStream) {
      onPlayLiveStream(channelObj);
    } else if (onTuneLiveStream) {
      onTuneLiveStream(channelObj.streamUrl, channelObj.name);
    }
    onClose();
  };

  const handleAdd = (item: YouTubeLiveSearchResult) => {
    soundEffects.playSelectChime();
    const channelObj = createChannelObject(item);
    onAddChannel(channelObj);
    setAddedIds((prev) => new Set([...prev, item.videoId]));
  };

  if (!isOpen) return null;

  const isConfigured = Boolean(apiStatus?.configured || getStoredYouTubeApiKey());

  return (
    <div
      id="youtube-live-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn select-none"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c0c0c] border border-red-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-red-950/40 via-neutral-900 to-black">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400">
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  YouTube Live Channels Explorer
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-600/20 text-red-400 border border-red-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                  DATA API v3
                </span>
              </div>
              <p className="text-xs text-white/50">
                Discover active live broadcasts, monitor real-time viewers, and stream with TV remote sync.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsKeyPanelOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-colors ${
                isKeyPanelOpen
                  ? 'bg-red-500/20 border-red-500/40 text-red-400'
                  : isConfigured
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              <span>{isConfigured ? 'API Connected' : 'Configure API Key'}</span>
            </button>

            <button
              onClick={() => {
                soundEffects.playBackTone();
                onClose();
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
              title="Close [Esc]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Collapsible API Key Management Drawer */}
        {isKeyPanelOpen && (
          <div className="p-4 sm:p-5 bg-neutral-900 border-b border-red-500/20 space-y-3 animate-fadeIn">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-red-400" />
                  <span>Google YouTube Data API v3 Key</span>
                </h4>
                <p className="text-xs text-white/60 mt-0.5">
                  Enter your YouTube API key to enable live stream auto-healing, real-time viewer counts, and unrestricted search across Telugu live broadcasts.
                </p>
              </div>

              <a
                href="https://console.cloud.google.com/apis/library/youtube.googleapis.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 font-mono underline shrink-0"
              >
                <span>Get Free Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1">
                <input
                  type={showKeyPassword ? 'text' : 'password'}
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Paste YouTube Data API Key (AIzaSy...)"
                  className="w-full pl-3 pr-10 py-2 rounded-lg bg-black border border-white/20 text-white placeholder-white/40 text-xs font-mono focus:outline-none focus:border-red-500"
                />
                <button
                  type="button"
                  onClick={() => setShowKeyPassword(!showKeyPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showKeyPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleSaveAndVerifyKey}
                  disabled={isVerifyingKey}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-bold font-mono transition-all shadow"
                >
                  {isVerifyingKey ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isVerifyingKey ? 'Verifying...' : 'Save & Verify'}</span>
                </button>

                {apiKeyInput && (
                  <button
                    onClick={handleClearKey}
                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/70 hover:text-white text-xs font-mono transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {keyValidationMessage && (
              <div
                className={`p-2.5 rounded-lg text-xs flex items-center gap-2 font-mono ${
                  keyValidationMessage.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : keyValidationMessage.type === 'error'
                    ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                }`}
              >
                {keyValidationMessage.type === 'success' ? (
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{keyValidationMessage.text}</span>
              </div>
            )}
          </div>
        )}

        {/* API Status Banner */}
        <div className="px-4 sm:px-6 py-2.5 bg-neutral-900/60 border-b border-white/5 flex items-center justify-between text-xs text-white/70 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-mono font-bold text-white">YouTube IFrame API:</span>
            <span className="text-emerald-400 font-mono">Active</span>
            <span className="text-white/30">•</span>
            <span className="font-mono font-bold text-white">YouTube Data API v3:</span>
            <span
              className={`font-mono font-bold ${
                isConfigured ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {isConfigured ? 'Connected (Live Stats Enabled)' : 'Key Not Configured'}
            </span>
          </div>

          <div className="text-[11px] text-white/50 font-mono">
            {isConfigured
              ? 'Real-time viewer counts & live stream auto-healing active'
              : 'Click "Configure API Key" to unlock unlimited search'}
          </div>
        </div>

        {/* Search Bar & Preset Category Chips */}
        <div className="p-4 sm:p-5 border-b border-white/5 bg-[#0e0e0e] space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              performSearch(searchQuery);
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search live streams (e.g. TV9 Telugu live, NTV live, Sakshi, devotional...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-red-500 transition-colors font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-bold shadow-lg transition-transform active:scale-95 shrink-0"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span>Search Live</span>
            </button>
          </form>

          {/* Preset Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-white/40 font-mono mr-1">Presets:</span>
            {PRESET_QUERIES.map((preset) => (
              <button
                key={preset.label}
                onClick={() => {
                  setSearchQuery(preset.query);
                  performSearch(preset.query);
                }}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                  searchQuery === preset.query
                    ? 'bg-red-600 text-white font-bold shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {isLoading ? (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-red-500 animate-spin" />
              <p className="text-sm font-bold text-white">
                Querying YouTube Live Broadcasting API...
              </p>
              <p className="text-xs text-white/40 max-w-sm">
                Scanning active live streams and extracting high-definition broadcast feeds.
              </p>
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {results.map((item) => {
                const isAdded = addedIds.has(item.videoId) || existingChannels.some((c) => c.streamUrl?.includes(item.videoId));
                return (
                  <div
                    key={item.videoId}
                    className="p-3.5 rounded-xl bg-[#121212] hover:bg-[#161616] border border-white/10 hover:border-red-500/40 transition-all flex flex-col justify-between group"
                  >
                    <div className="flex gap-3">
                      {/* Thumbnail with Live Badge */}
                      <div className="relative w-28 h-20 shrink-0 rounded-lg overflow-hidden bg-black border border-white/10">
                        <img
                          src={
                            item.thumbnailUrl ||
                            `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`
                          }
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute top-1 left-1 bg-red-600/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          <span>LIVE</span>
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-red-400 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-white/50 truncate mt-1">
                          {item.channelTitle}
                        </p>
                        <p className="text-[10px] text-white/40 font-mono mt-0.5">
                          ID: {item.videoId}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-white/5">
                      <button
                        onClick={() => handleTune(item)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Now</span>
                      </button>

                      <button
                        onClick={() => handleAdd(item)}
                        disabled={isAdded}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
                          isAdded
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 cursor-default'
                            : 'bg-white/5 hover:bg-white/10 text-white border-white/10 active:scale-95'
                        }`}
                        title="Add to Channel List"
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>In Channels</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Channel</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : hasSearched ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <Tv className="w-12 h-12 text-white/20" />
              <h4 className="text-base font-bold text-white">No active live streams returned</h4>
              <p className="text-xs text-white/40 max-w-sm">
                Try refining your search keyword above or click "Configure API Key" to add your Google YouTube API credentials.
              </p>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-white/10 bg-[#090909] flex items-center justify-between text-xs text-white/50 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-red-400" />
            <span>YouTube Live Player uses official Google IFrame Player API with TV Remote &amp; Volume Sync.</span>
          </div>

          <button
            onClick={() => {
              soundEffects.playBackTone();
              onClose();
            }}
            className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-mono text-xs font-bold transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
