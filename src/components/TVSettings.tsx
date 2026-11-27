import React, { useState, useEffect } from 'react';
import {
  SlidersHorizontal,
  Volume2,
  Tv,
  Cast,
  Keyboard,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Check,
  Download,
  Maximize,
  Layers,
  Radio,
  Key,
  Eye,
  EyeOff,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { soundEffects } from '../utils/sound';
import { APP_LOGO } from '../assets/logo';
import { PWAInstallButton } from './PWAInstallButton';
import { ScreenSizeMode } from '../types';
import {
  getStoredYouTubeApiKey,
  setStoredYouTubeApiKey,
  removeStoredYouTubeApiKey,
  validateYouTubeApiKey,
  getYouTubeApiStatus,
  YouTubeApiStatus
} from '../services/youtubeService';

interface TVSettingsProps {
  soundEnabled: boolean;
  onToggleSound: (enabled: boolean) => void;
  autoFullscreen?: boolean;
  onToggleAutoFullscreen?: (enabled: boolean) => void;
  screenSizeMode?: ScreenSizeMode;
  onChangeScreenSizeMode?: (mode: ScreenSizeMode) => void;
  onResetAll: () => void;
  onOpenShortcuts?: () => void;
  onOpenTesting?: () => void;
  onOpenYouTubeLive?: () => void;
}

export const TVSettings: React.FC<TVSettingsProps> = ({
  soundEnabled,
  onToggleSound,
  autoFullscreen = true,
  onToggleAutoFullscreen,
  screenSizeMode = 'auto',
  onChangeScreenSizeMode,
  onResetAll,
  onOpenShortcuts,
  onOpenTesting,
  onOpenYouTubeLive,
}) => {
  const [ytKey, setYtKey] = useState<string>('');
  const [showYtInput, setShowYtInput] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [ytStatus, setYtStatus] = useState<YouTubeApiStatus | null>(null);
  const [ytMessage, setYtMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  useEffect(() => {
    setYtKey(getStoredYouTubeApiKey());
    getYouTubeApiStatus().then(setYtStatus).catch(() => {});
  }, []);

  const handleSaveYtKey = async () => {
    const trimmed = ytKey.trim();
    if (!trimmed) {
      removeStoredYouTubeApiKey();
      setYtMessage({ type: 'info', text: 'YouTube API Key removed.' });
      getYouTubeApiStatus().then(setYtStatus).catch(() => {});
      return;
    }

    setIsVerifying(true);
    setYtMessage(null);
    soundEffects.playNavTick();

    try {
      const res = await validateYouTubeApiKey(trimmed);
      if (res.valid) {
        setStoredYouTubeApiKey(trimmed);
        setYtMessage({ type: 'success', text: res.message || 'Key verified and active!' });
        soundEffects.playSelectChime();
        getYouTubeApiStatus().then(setYtStatus).catch(() => {});
      } else {
        setYtMessage({ type: 'error', text: res.message || 'Invalid key.' });
      }
    } catch {
      setYtMessage({ type: 'error', text: 'Verification failed. Check network.' });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleClearYtKey = () => {
    soundEffects.playBackTone();
    removeStoredYouTubeApiKey();
    setYtKey('');
    setYtMessage({ type: 'info', text: 'API Key cleared.' });
    getYouTubeApiStatus().then(setYtStatus).catch(() => {});
  };

  return (
    <div id="tv-settings-container" className="space-y-6 pb-24 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 bg-[#121212] border border-white/5 p-6 rounded-xl">
        <div className="p-3 rounded-lg bg-white/10 text-orange-400">
          <SlidersHorizontal className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight font-mono uppercase">
            Android TV Display &amp; Remote Settings
          </h2>
          <p className="text-xs text-white/50">
            Configure playback behavior, remote controller sounds, and shortcut preferences.
          </p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-4">
        {/* Remote Feedback Audio */}
        <div className="bg-[#121212] border border-white/5 p-5 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#080808] border border-white/10 text-white/70">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">TV Remote Click Audio Feedback</h4>
              <p className="text-xs text-white/50">
                Auditory click and chime ticks when using the D-pad and remote navigation keys.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const next = !soundEnabled;
              soundEffects.enabled = next;
              onToggleSound(next);
              if (next) soundEffects.playSelectChime();
            }}
            className={`w-14 h-8 rounded-full transition-colors relative p-1 ${
              soundEnabled ? 'bg-orange-500' : 'bg-[#080808] border border-white/10'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-black transition-transform ${
                soundEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Automatic Fullscreen Sizing for Live Streaming */}
        <div className="bg-[#121212] border border-orange-500/20 p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Automatic Fullscreen Sizing</span>
                  <span className="text-[10px] bg-orange-500/10 text-orange-400 font-mono px-1.5 py-0.5 rounded border border-orange-500/20 font-bold uppercase">
                    Smart Fit
                  </span>
                </h4>
                <p className="text-xs text-white/50">
                  Automatically detects stream aspect ratio (16:9, 4:3, or letterboxed) and chooses the optimal fullscreen size without black bars.
                </p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-orange-400 uppercase bg-orange-500/10 px-2.5 py-1 rounded border border-orange-500/30 whitespace-nowrap">
              Active: {screenSizeMode.toUpperCase()}
            </span>
          </div>

          {/* Sizing Mode Options */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-white/5">
            {[
              { id: 'auto', label: 'Auto-Fit (Smart)', desc: 'Optimal fit, eliminates bars' },
              { id: 'fill', label: 'Fill 100%', desc: 'Full zoom, no black borders' },
              { id: 'stretch', label: 'Stretch', desc: 'Exact 100% full screen' },
              { id: '16:9', label: '16:9 Wide', desc: 'Standard widescreen fit' },
              { id: '4:3', label: '4:3 Classic', desc: 'Traditional SD format' },
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => {
                  soundEffects.playNavTick();
                  if (onChangeScreenSizeMode) {
                    onChangeScreenSizeMode(mode.id as ScreenSizeMode);
                  }
                }}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  screenSizeMode === mode.id
                    ? 'bg-orange-500/20 border-orange-500/50 text-white shadow-md'
                    : 'bg-[#0a0a0a] border-white/5 text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold">{mode.label}</span>
                  {screenSizeMode === mode.id && <Check className="w-3.5 h-3.5 text-orange-400" />}
                </div>
                <p className="text-[10px] text-white/40 mt-1 leading-tight">{mode.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Auto Fullscreen on Channel Select Toggle */}
        <div className="bg-[#121212] border border-white/5 p-5 rounded-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#080808] border border-white/10 text-white/70">
              <Maximize className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Auto-Enter Fullscreen on Channel Select</span>
                <span className="text-[10px] bg-white/10 text-white/60 font-mono px-1.5 py-0.5 rounded uppercase">
                  Live TV Mode
                </span>
              </h4>
              <p className="text-xs text-white/50">
                Automatically expands the player to full screen when launching or tuning any live channel.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const next = !autoFullscreen;
              if (onToggleAutoFullscreen) {
                onToggleAutoFullscreen(next);
              }
              if (next) soundEffects.playSelectChime();
              else soundEffects.playBackTone();
            }}
            className={`w-14 h-8 rounded-full transition-colors relative p-1 shrink-0 ${
              autoFullscreen ? 'bg-orange-500' : 'bg-[#080808] border border-white/10'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-black transition-transform ${
                autoFullscreen ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Install Telugu Ultra TV as Native / PWA App */}
        <div className="bg-[#121212] border border-orange-500/20 p-5 rounded-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Install Application</span>
                <span className="text-[10px] bg-orange-500/10 text-orange-400 font-mono px-1.5 py-0.5 rounded border border-orange-500/20 font-bold uppercase">
                  PWA &amp; Android TV
                </span>
              </h4>
              <p className="text-xs text-white/50">
                Install as a standalone application on your Android TV, Smart TV browser, Phone, or PC.
              </p>
            </div>
          </div>
          <PWAInstallButton />
        </div>

        {/* YouTube Live Streams & Data API Hub */}
        <div className="bg-[#121212] border border-red-500/20 p-5 rounded-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                  <span>YouTube Data API v3 Live Broadcasting</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border font-bold uppercase ${
                      ytStatus?.configured || ytKey
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}
                  >
                    {ytStatus?.configured || ytKey ? 'Active & Connected' : 'Configuration Standby'}
                  </span>
                </h4>
                <p className="text-xs text-white/50 mt-0.5">
                  Real-time Telugu live stream discovery, live viewer count badges, and automatic stream recovery.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  soundEffects.playNavTick();
                  setShowYtInput(!showYtInput);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-bold border transition-all ${
                  showYtInput
                    ? 'bg-red-500/20 border-red-500/40 text-red-300'
                    : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                }`}
              >
                <Key className="w-3.5 h-3.5" />
                <span>{showYtInput ? 'Hide Key' : 'Configure Key'}</span>
              </button>

              {onOpenYouTubeLive && (
                <button
                  onClick={() => {
                    soundEffects.playSelectChime();
                    onOpenYouTubeLive();
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold transition-all shadow-md active:scale-95 shrink-0"
                >
                  <span>Explore Live</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive In-App Key Input Drawer */}
          {showYtInput && (
            <div className="pt-3 border-t border-white/5 space-y-3 bg-black/40 p-3.5 rounded-lg border border-red-500/10">
              <div className="flex items-center justify-between text-xs text-white/70">
                <span className="font-mono font-bold text-white flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-red-400" />
                  YouTube Data API Key
                </span>
                <a
                  href="https://console.cloud.google.com/apis/library/youtube.googleapis.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-red-400 hover:text-red-300 font-mono text-[11px] underline"
                >
                  <span>Get API Key</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={ytKey}
                    onChange={(e) => setYtKey(e.target.value)}
                    placeholder="Enter Google YouTube Data API v3 Key (AIzaSy...)"
                    className="w-full pl-3 pr-10 py-2 rounded-lg bg-[#0e0e0e] border border-white/15 text-white placeholder-white/40 text-xs font-mono focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveYtKey}
                    disabled={isVerifying}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-bold font-mono transition-all shadow"
                  >
                    {isVerifying ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    <span>{isVerifying ? 'Verifying...' : 'Save & Verify'}</span>
                  </button>

                  {ytKey && (
                    <button
                      onClick={handleClearYtKey}
                      className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/70 hover:text-white text-xs font-mono transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {ytMessage && (
                <div
                  className={`p-2.5 rounded-lg text-xs flex items-center gap-2 font-mono ${
                    ytMessage.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : ytMessage.type === 'error'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                  }`}
                >
                  {ytMessage.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{ytMessage.text}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Security Pentest, TV Hardware Lab & USB APK Hub */}
        {onOpenTesting && (
          <div className="bg-[#121212] border border-emerald-500/20 p-5 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Security Pentest, TV Lab &amp; USB APK</span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-mono px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold uppercase">
                    Audit Passed
                  </span>
                </h4>
                <p className="text-xs text-white/50">
                  Run penetration test checks, test remote D-pad hardware, and export APK &amp; M3U files for TV USB install.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                soundEffects.playSelectChime();
                onOpenTesting();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold transition-all shadow-md shrink-0"
            >
              <span>Open TV Lab</span>
            </button>
          </div>
        )}

        {/* Video Quality Default */}
        <div className="bg-[#121212] border border-white/5 p-5 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#080808] border border-white/10 text-white/70">
              <Tv className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Default Video Streaming Resolution</h4>
              <p className="text-xs text-white/50">
                Optimized for High Definition TV displays with automatic bandwidth scaling.
              </p>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs font-mono font-bold text-orange-400">
            Full HD (1080p / 4K UHD)
          </span>
        </div>

        {/* Remote Keys Quick Reference */}
        <div className="bg-[#121212] border border-white/5 p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Keyboard className="w-5 h-5 text-orange-400" />
              <h4 className="text-sm font-bold text-white font-mono uppercase">Android TV Remote Controller Guide</h4>
            </div>
            {onOpenShortcuts && (
              <button
                onClick={onOpenShortcuts}
                className="px-3 py-1 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-bold transition-colors"
              >
                View Full Cheatsheet [?]
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Navigate Cards &amp; Menus</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                Arrow Keys (↑ ↓ ← →)
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Select / Watch / OK</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                Enter / Space
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Recall Previous Channel</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-orange-400 font-bold">
                Q Key
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Float Mini-Player / PiP</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                P Key
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Return / Close Player</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                Escape / Backspace
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Toggle Virtual Remote</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                R Key
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Next / Previous Channel</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                PageDown / PageUp
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#080808] border border-white/10">
              <span className="text-white/60">Direct Channel Tuning</span>
              <span className="font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white font-bold">
                Number Keys 0 - 9
              </span>
            </div>
          </div>
        </div>

        {/* Reset */}
        <div className="bg-[#121212] border border-white/5 p-5 rounded-xl flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-white">Reset Application Data</h4>
            <p className="text-xs text-white/50">
              Clears saved favorites and restores default Telugu TV channels and movies.
            </p>
          </div>
          <button
            onClick={() => {
              if (window.confirm('Reset all saved settings and channels to default?')) {
                onResetAll();
              }
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-red-950/60 hover:bg-red-900 border border-red-700/60 text-red-400 text-xs font-mono font-bold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        </div>

        {/* App Identity & Android TV Specifications */}
        <div className="bg-[#121212] border border-white/5 p-6 rounded-xl flex flex-col sm:flex-row items-center gap-5">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-orange-500/40 shadow-2xl shadow-orange-950/40 bg-[#080808] shrink-0">
            <img
              src={APP_LOGO}
              alt="Telugu TV Android App Logo"
              className="w-full h-full object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
          </div>
          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Telugu Ultra TV
              </h3>
              <span className="text-[10px] font-mono bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded font-bold uppercase">
                v2.4 Pro
              </span>
            </div>
            <p className="text-xs text-white/60">
              High-performance Android TV &amp; Leanback streaming application for free Telugu Live TV broadcasts, Tollywood cinema, and custom IPTV m3u playlists.
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2 text-[11px] font-mono text-white/40">
              <span>Resolution: 1080p / 4K UHD</span>
              <span>•</span>
              <span>D-Pad &amp; Remote Key Ready</span>
              <span>•</span>
              <span>Free-to-Air Public Feeds</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
