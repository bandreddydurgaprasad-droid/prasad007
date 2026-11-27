/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Channel, Movie, ActiveScreen, ChannelCategory, ChannelSortOption, ScreenSizeMode } from './types';
import { RAW_NOTEPAD_DEFAULT, parseNotepadToChannels, refreshChannelLogos } from './data/defaultChannels';
import { DEFAULT_MOVIES } from './data/defaultMovies';
import { TVNavbar } from './components/TVNavbar';
import { ChannelGrid, GridDensity } from './components/ChannelGrid';
import { MoviesGrid } from './components/MoviesGrid';
import { TVPlayer } from './components/TVPlayer';
import { MiniPlayer } from './components/MiniPlayer';
import { TVRemote } from './components/TVRemote';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { NotepadConfig } from './components/NotepadConfig';
import { EPGGuide } from './components/EPGGuide';
import { TVSettings } from './components/TVSettings';
import { TVTestingAndExport } from './components/TVTestingAndExport';
import { YouTubeLiveModal } from './components/YouTubeLiveModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { soundEffects } from './utils/sound';
import { Tv, Star, Radio } from 'lucide-react';

const STORAGE_KEY_NOTEPAD = 'telugu_tv_notepad_config_v6';
const STORAGE_KEY_CHANNELS = 'telugu_tv_channels_v6';
const STORAGE_KEY_MOVIES = 'telugu_tv_movies_v2';
const STORAGE_KEY_SOUND = 'telugu_tv_sound_v1';
const STORAGE_KEY_DENSITY = 'telugu_tv_density_v1';
const STORAGE_KEY_SORT = 'telugu_tv_channel_sort';
const STORAGE_KEY_RECENT = 'telugu_tv_recent_v2';
const STORAGE_KEY_AUTO_FULLSCREEN = 'telugu_tv_auto_fullscreen_v1';
const STORAGE_KEY_SCREEN_SIZE = 'telugu_tv_screen_size_mode_v1';

export default function App() {
  // State: Notepad & Channels
  const [notepadText, setNotepadText] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_NOTEPAD);
    const deprecatedMarkers = [
      'bhoomtv.org',
      'bhoomtv.me',
      'bx-tv.com',
      'yupptv.com/channels/',
      'd1g35elx8qnif3.cloudfront.net',
      'mumt03.tangotv.in/Dsly5z3H',
      'mumt01.tangotv.in/O5aw8Zn3APPRIME',
      '2mk9qae4rwyb-hls-live.wmncdn.net',
      'siti-movies/manifest.m3u8',
      'hathway-telugu/manifest.m3u8',
      '13b5735d-52c3-4be0-853d-e0ec0127e708/manifest.m3u8',
      'http://cdn.pishow.tv',
      'F3G3YxW5g5A',
      'XmAP0Ps_kPI',
      'kYJvA5Psh_o',
      'fXvV0M9p4kE',
      '132Xv_w_0Zg',
      '35Uu61pE7aE',
      '8kY2p8W42u0',
      '5rG4n6yWj4g',
      'LSzQR-64gzg',
      'bj3m27J9bxI',
      'EEVACQQms3M',
      '3B1xbIiGejs',
      'hsNPaF8JlzU',
    ];

    const hasDeprecatedUrls = Boolean(saved && deprecatedMarkers.some((m) => saved.includes(m)));

    if (!saved) {
      localStorage.setItem(STORAGE_KEY_NOTEPAD, RAW_NOTEPAD_DEFAULT);
      return RAW_NOTEPAD_DEFAULT;
    }

    const defaultMap = new Map<string, string>();
    for (const rawLine of RAW_NOTEPAD_DEFAULT.split('\n')) {
      const line = rawLine.trim();
      if (!line || !line.includes(':')) continue;
      const idx = line.indexOf(':');
      const name = line.slice(0, idx).trim();
      const url = line.slice(idx + 1).trim();
      if (name && url) {
        defaultMap.set(name.toUpperCase().replace(/[^A-Z0-9]/g, ''), url);
      }
    }

    let nextText = saved.includes('KTV NEW MOVIES:') ? saved.replace('KTV NEW MOVIES:', 'K TV:') : saved;

    if (hasDeprecatedUrls) {
      nextText = nextText
        .split('\n')
        .map((rawLine) => {
          const trimmed = rawLine.trim();
          if (!trimmed || !trimmed.includes(':')) return rawLine;
          const idx = trimmed.indexOf(':');
          const namePart = trimmed.slice(0, idx).trim();
          const urlPart = trimmed.slice(idx + 1).trim();
          const normKey = namePart.toUpperCase().replace(/[^A-Z0-9]/g, '');
          const upgradedUrl = defaultMap.get(normKey);
          if (upgradedUrl && deprecatedMarkers.some((m) => urlPart.includes(m))) {
            return `${namePart}:${upgradedUrl}`;
          }
          return rawLine;
        })
        .join('\n');
    }

    // Ensure key channels exist while keeping any custom user additions
    const upper = nextText.toUpperCase();
    const requiredAdditions: Array<[string, string]> = [
      ['WOW KIDZ', `WOW KIDZ TELUGU:${defaultMap.get('WOWKIDZTELUGU') || ''}`],
      ['TELEMAX', `TELEMAX TELUGU:${defaultMap.get('TELEMAXTELUGU') || ''}`],
      ['2 TELUGU', `2 TELUGU:${defaultMap.get('2TELUGU') || ''}`],
    ];
    for (const [marker, fullLine] of requiredAdditions) {
      if (!upper.includes(marker) && !fullLine.endsWith(':')) {
        nextText = `${nextText.trim()}\n${fullLine}`;
      }
    }

    if (nextText !== saved) {
      localStorage.setItem(STORAGE_KEY_NOTEPAD, nextText);
    }
    return nextText;
  });

  const [channels, setChannels] = useState<Channel[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CHANNELS);
    if (saved) {
      try {
        const parsed: Channel[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasLegacyHttpPishow = parsed.some((c) => c.streamUrl?.includes('http://cdn.pishow.tv'));
          const hasBhakthi = parsed.some((c) => c.name.toLowerCase().includes('bhakthi') || c.name.toLowerCase().includes('bakthi'));
          const hasKtv = parsed.some((c) => c.name.toLowerCase().includes('ktv') || c.originalUrl.includes('ktv') || c.originalUrl.includes('bhoomtv'));
          const hasWowKidz = parsed.some((c) => c.name.toLowerCase().includes('wow kidz') || c.originalUrl.includes('wow-kidz') || c.originalUrl.includes('wowkidz'));
          const hasTelemax = parsed.some((c) => c.name.toLowerCase().includes('telemax') || c.originalUrl.includes('telemax'));
          const hasTwoTelugu = parsed.some((c) => c.name.toLowerCase().includes('2 telugu') || c.name.toLowerCase() === '2' || c.originalUrl.includes('2-telugu'));

          if (!hasLegacyHttpPishow && hasBhakthi && hasKtv && parsed.length >= 20) {
            const upgraded = refreshChannelLogos(parsed);
            if (!hasWowKidz) {
              const wowHls =
                'https://yuppparoriglin.akamaized.net/181224/smil:wowkidztelgu.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b';
              upgraded.push({
                id: `ch-${upgraded.length + 1}-wow-kidz`,
                number: upgraded.length + 1,
                name: 'Wow Kidz Telugu',
                originalUrl: wowHls,
                streamType: 'hls',
                streamUrl: wowHls,
                embedUrl: wowHls,
                officialWebsite: 'https://bhoomtv.me/live/wow-kidz-telugu/',
                category: 'Kids',
                logo: 'https://yt3.googleusercontent.com/a-/AOh14GjmTK9uPWtjKp6JJj_Sf0M_N-sj6u3CE2BLSw=s500-c-k-c0x00ffffff-no-rj',
                logoColor: '#f59e0b',
                quality: 'HD',
                isFavorite: false,
                language: 'Telugu',
                epgCurrent: 'Wow Kidz Telugu: Non-Stop Vir The Robot Boy, Chacha Bhatija & Motu Patlu Cartoons',
                epgNext: 'Wow Kidz Telugu: Non-Stop Cartoon Adventures in Telugu',
                description: 'Official 24x7 Kids cartoon live transmission featuring popular animated adventures in Telugu.',
              });
            }
            if (!hasTelemax) {
              const telemaxYt = 'https://www.youtube.com/watch?v=YsqCtfCjhO8';
              upgraded.push({
                id: `ch-${upgraded.length + 1}-telemax`,
                number: upgraded.length + 1,
                name: 'Telemax Telugu',
                originalUrl: telemaxYt,
                streamType: 'youtube',
                streamUrl: telemaxYt,
                embedUrl: 'https://www.youtube.com/embed/YsqCtfCjhO8?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1',
                officialWebsite: 'https://bhoomtv.me/live/telemax-telugu/',
                category: 'Entertainment',
                logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="tmx" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23e11d48"/><stop offset="100%" stop-color="%239333ea"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23tmx)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.15"/><text x="80" y="72" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="22" fill="%23ffffff" text-anchor="middle" letter-spacing="1.5">TELEMAX</text><rect x="40" y="88" width="80" height="22" rx="11" fill="%23fbbf24"/><text x="80" y="103" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="800" font-size="12" fill="%230f172a" text-anchor="middle" letter-spacing="1">TELUGU</text></svg>',
                logoColor: '#e11d48',
                quality: 'HD',
                isFavorite: false,
                language: 'Telugu',
                epgCurrent: 'Telemax Telugu: Daily Serials, Comedy Shows & Telugu Non-Stop Entertainment',
                epgNext: 'Telemax Telugu: Prime Time Family Drama & Specials',
                description: 'Official 24x7 Telugu general entertainment television broadcast featuring popular daily serials, cultural comedy shows and specials.',
              });
            }
            if (!hasTwoTelugu) {
              const twoTeluguYt = 'https://www.youtube.com/watch?v=x2YwklAQqLA';
              upgraded.push({
                id: `ch-${upgraded.length + 1}-2-telugu`,
                number: upgraded.length + 1,
                name: '2 Telugu',
                originalUrl: twoTeluguYt,
                streamType: 'youtube',
                streamUrl: twoTeluguYt,
                embedUrl: 'https://www.youtube.com/embed/x2YwklAQqLA?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1',
                officialWebsite: 'https://bhoomtv.me/live/2-telugu/',
                category: 'Entertainment',
                logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="twot" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%232563eb"/><stop offset="100%" stop-color="%234f46e5"/></linearGradient><linearGradient id="twoGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde047"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="160" height="160" rx="32" fill="url(%23twot)"/><circle cx="80" cy="80" r="58" fill="white" fill-opacity="0.12"/><text x="80" y="80" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="62" fill="url(%23twoGold)" text-anchor="middle">2</text><rect x="36" y="96" width="88" height="24" rx="12" fill="%23ffffff"/><text x="80" y="113" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif" font-weight="900" font-size="12" fill="%231e3a8a" text-anchor="middle" letter-spacing="2">TELUGU</text></svg>',
                logoColor: '#2563eb',
                quality: 'HD',
                isFavorite: false,
                language: 'Telugu',
                epgCurrent: '2 Telugu: 24x7 Non-Stop Telugu Entertainment, Superhit Movies & Special Shows',
                epgNext: '2 Telugu: Prime Entertainment & Telugu Feature Shows',
                description: 'Official 24x7 Telugu live streaming television channel featuring regional entertainment, movies, and cultural programming.',
              });
            }
            localStorage.setItem(STORAGE_KEY_CHANNELS, JSON.stringify(upgraded));
            return upgraded;
          }
        }
      } catch {
        // fallback
      }
    }
    const fresh = parseNotepadToChannels(RAW_NOTEPAD_DEFAULT);
    localStorage.setItem(STORAGE_KEY_CHANNELS, JSON.stringify(fresh));
    return fresh;
  });

  // State: Movies
  const [movies, setMovies] = useState<Movie[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_MOVIES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return DEFAULT_MOVIES;
  });

  // Navigation & UI State
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('channels');
  const [selectedCategory, setSelectedCategory] = useState<ChannelCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRemoteOpen, setIsRemoteOpen] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SOUND);
    return saved ? JSON.parse(saved) : true;
  });
  const [gridDensity, setGridDensity] = useState<GridDensity>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_DENSITY);
    return (saved as GridDensity) || 'fit';
  });

  const [channelSort, setChannelSort] = useState<ChannelSortOption>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SORT);
      if (saved === 'Default' || saved === 'Alphabetical' || saved === 'Number-based') {
        return saved as ChannelSortOption;
      }
    } catch {}
    return 'Default';
  });

  const handleSetGridDensity = (density: GridDensity) => {
    setGridDensity(density);
    localStorage.setItem(STORAGE_KEY_DENSITY, density);
  };

  const handleSetChannelSort = (sort: ChannelSortOption) => {
    setChannelSort(sort);
    try {
      localStorage.setItem(STORAGE_KEY_SORT, sort);
    } catch {}
  };

  // Player State
  const [activePlayerItem, setActivePlayerItem] = useState<{
    item: Channel | Movie;
    type: 'channel' | 'movie';
  } | null>(null);
  const [isPlayerMinimized, setIsPlayerMinimized] = useState<boolean>(false);
  const [previousChannel, setPreviousChannel] = useState<Channel | null>(null);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [isYouTubeLiveModalOpen, setIsYouTubeLiveModalOpen] = useState<boolean>(false);
  const [recentChannelIds, setRecentChannelIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RECENT);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Auto-Fullscreen and Screen Sizing Mode State
  const [autoFullscreen, setAutoFullscreen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AUTO_FULLSCREEN);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [screenSizeMode, setScreenSizeMode] = useState<ScreenSizeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SCREEN_SIZE);
      return (saved as ScreenSizeMode) || 'auto';
    } catch {
      return 'auto';
    }
  });

  const handleToggleAutoFullscreen = (enabled: boolean) => {
    setAutoFullscreen(enabled);
    try {
      localStorage.setItem(STORAGE_KEY_AUTO_FULLSCREEN, JSON.stringify(enabled));
    } catch {}
  };

  const handleSetScreenSizeMode = (mode: ScreenSizeMode) => {
    setScreenSizeMode(mode);
    try {
      localStorage.setItem(STORAGE_KEY_SCREEN_SIZE, mode);
    } catch {}
  };

  // Direct Number Tuning State
  const [digitBuffer, setDigitBuffer] = useState<string>('');
  const [tuningBanner, setTuningBanner] = useState<{ number: number; name?: string } | null>(null);

  // Spatial Focus State for Remote D-Pad
  const [focusedZone, setFocusedZone] = useState<'categories' | 'channels'>('channels');
  const [focusedChannelIndex, setFocusedChannelIndex] = useState(0);
  const [focusedMovieIndex, setFocusedMovieIndex] = useState(0);

  // Reset D-pad channel focus when filters or sort change
  useEffect(() => {
    setFocusedChannelIndex(0);
  }, [selectedCategory, searchQuery, channelSort]);

  // Sync sound utility
  useEffect(() => {
    soundEffects.enabled = soundEnabled;
    localStorage.setItem(STORAGE_KEY_SOUND, JSON.stringify(soundEnabled));
  }, [soundEnabled]);

  // Persist Channels when updated
  const handleUpdateChannels = (updated: Channel[]) => {
    setChannels(updated);
    localStorage.setItem(STORAGE_KEY_CHANNELS, JSON.stringify(updated));
  };

  // Save notepad text & re-parse
  const handleSaveNotepadText = (text: string) => {
    setNotepadText(text);
    localStorage.setItem(STORAGE_KEY_NOTEPAD, text);
    const parsed = parseNotepadToChannels(text);
    setChannels(parsed);
    localStorage.setItem(STORAGE_KEY_CHANNELS, JSON.stringify(parsed));
  };

  // Reset to original default
  const handleResetToDefault = () => {
    setNotepadText(RAW_NOTEPAD_DEFAULT);
    localStorage.removeItem(STORAGE_KEY_NOTEPAD);
    const defaultParsed = parseNotepadToChannels(RAW_NOTEPAD_DEFAULT);
    setChannels(defaultParsed);
    localStorage.removeItem(STORAGE_KEY_CHANNELS);
    setMovies(DEFAULT_MOVIES);
    localStorage.removeItem(STORAGE_KEY_MOVIES);
  };

  // Filtered & Sorted Channels
  const filteredChannels = useMemo(() => {
    const list = channels.filter((ch) => {
      if (ch.isHidden) return false;
      // Category filter
      if (selectedCategory === 'Favorites') {
        if (!ch.isFavorite) return false;
      } else if (selectedCategory !== 'All' && ch.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          ch.name.toLowerCase().includes(query) ||
          ch.category.toLowerCase().includes(query) ||
          String(ch.number).includes(query)
        );
      }
      return true;
    });

    if (channelSort === 'Alphabetical') {
      return [...list].sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true })
      );
    }
    if (channelSort === 'Number-based') {
      return [...list].sort((a, b) => a.number - b.number);
    }
    return list;
  }, [channels, selectedCategory, searchQuery, channelSort]);

  // Favorites Count
  const favoritesCount = useMemo(() => {
    const chFavs = channels.filter((c) => c.isFavorite).length;
    const movFavs = movies.filter((m) => m.isFavorite).length;
    return chFavs + movFavs;
  }, [channels, movies]);

  // Recently Watched Channels
  const recentChannels = useMemo(() => {
    return recentChannelIds
      .map((id) => channels.find((ch) => ch.id === id))
      .filter((ch): ch is Channel => ch !== undefined && !ch.isHidden);
  }, [recentChannelIds, channels]);

  // Unified Channel Selection with Recall & Recent Tracking
  const handleSelectChannel = useCallback(
    (channel: Channel) => {
      if (activePlayerItem?.type === 'channel' && (activePlayerItem.item as Channel).id !== channel.id) {
        setPreviousChannel(activePlayerItem.item as Channel);
      }
      setActivePlayerItem({ item: channel, type: 'channel' });
      setIsPlayerMinimized(false);

      // Attempt immediate hardware fullscreen entry if autoFullscreen is enabled
      if (autoFullscreen && !document.fullscreenElement) {
        try {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } catch {}
      }

      // Persist to recent channels
      setRecentChannelIds((prev) => {
        const next = [channel.id, ...prev.filter((id) => id !== channel.id)].slice(0, 8);
        try {
          localStorage.setItem(STORAGE_KEY_RECENT, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [activePlayerItem, autoFullscreen]
  );

  // Add dynamic YouTube live channel to channel list
  const handleAddYouTubeChannel = useCallback((newChannel: Channel) => {
    setChannels((prev) => {
      const exists = prev.some((c) => c.id === newChannel.id || c.streamUrl === newChannel.streamUrl);
      if (exists) return prev;
      const next = [...prev, newChannel];
      try {
        localStorage.setItem(STORAGE_KEY_CHANNELS, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  // Persist resolved in-app stream URL for a channel when auto-recovered
  const handleStreamResolved = useCallback(
    (
      channelId: string,
      resolved: { streamType: Channel['streamType']; streamUrl: string; embedUrl?: string }
    ) => {
      setChannels((prev) => {
        const next = prev.map((ch) =>
          ch.id === channelId
            ? {
                ...ch,
                streamType: resolved.streamType,
                streamUrl: resolved.streamUrl,
                embedUrl: resolved.embedUrl || resolved.streamUrl,
                livePortalUrl: undefined,
              }
            : ch
        );
        try {
          localStorage.setItem(STORAGE_KEY_CHANNELS, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    []
  );

  // Channel Recall (Previous Channel Zap)
  const handleRecallChannel = useCallback(() => {
    if (previousChannel) {
      soundEffects.playSelectChime();
      handleSelectChannel(previousChannel);
    }
  }, [previousChannel, handleSelectChannel]);

  // Toggle channel favorite
  const handleToggleFavoriteChannel = (channelId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = channels.map((ch) =>
      ch.id === channelId ? { ...ch, isFavorite: !ch.isFavorite } : ch
    );
    handleUpdateChannels(updated);
  };

  // Toggle movie favorite
  const handleToggleFavoriteMovie = (movieId: string) => {
    const updated = movies.map((m) =>
      m.id === movieId ? { ...m, isFavorite: !m.isFavorite } : m
    );
    setMovies(updated);
    localStorage.setItem(STORAGE_KEY_MOVIES, JSON.stringify(updated));
  };

  // Tuning channel directly by number
  const tuneToChannelNumber = useCallback(
    (num: number) => {
      const match = channels.find((c) => c.number === num);
      if (match) {
        setTuningBanner({ number: num, name: match.name });
        setTimeout(() => {
          setActivePlayerItem({ item: match, type: 'channel' });
          setTuningBanner(null);
        }, 1200);
      } else {
        setTuningBanner({ number: num });
        setTimeout(() => setTuningBanner(null), 1500);
      }
    },
    [channels]
  );

  // Handle number input (supports multiple digits like 1 then 0 -> 10)
  const handleNumberInput = useCallback(
    (digit: number) => {
      soundEffects.playNavTick();
      const nextBuf = digitBuffer + String(digit);
      setDigitBuffer(nextBuf);
      const targetNum = parseInt(nextBuf, 10);
      tuneToChannelNumber(targetNum);

      // Clear buffer after 2 seconds
      setTimeout(() => {
        setDigitBuffer('');
      }, 2000);
    },
    [digitBuffer, tuneToChannelNumber]
  );

  // Channel Next / Prev surf (skips hidden channels)
  const handleNextChannel = useCallback(() => {
    if (!activePlayerItem || activePlayerItem.type !== 'channel') return;
    const visibleChannels = channels.filter((c) => !c.isHidden);
    if (visibleChannels.length === 0) return;
    const currentCh = activePlayerItem.item as Channel;
    const idx = visibleChannels.findIndex((c) => c.id === currentCh.id);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % visibleChannels.length;
    handleSelectChannel(visibleChannels[nextIdx]);
  }, [activePlayerItem, channels, handleSelectChannel]);

  const handlePrevChannel = useCallback(() => {
    if (!activePlayerItem || activePlayerItem.type !== 'channel') return;
    const visibleChannels = channels.filter((c) => !c.isHidden);
    if (visibleChannels.length === 0) return;
    const currentCh = activePlayerItem.item as Channel;
    const idx = visibleChannels.findIndex((c) => c.id === currentCh.id);
    const prevIdx = idx === -1 ? 0 : (idx - 1 + visibleChannels.length) % visibleChannels.length;
    handleSelectChannel(visibleChannels[prevIdx]);
  }, [activePlayerItem, channels, handleSelectChannel]);

  // Spatial D-pad Navigation Handler
  const handleDpadNavigate = useCallback(
    (direction: 'up' | 'down' | 'left' | 'right') => {
      soundEffects.playNavTick();

      if (activeScreen === 'channels') {
        const categoryOrder: ChannelCategory[] = [
          'All',
          'News',
          'Cable TV',
          'Kids',
          'Music',
          'Devotional',
          'Education',
          'Entertainment',
          'Movies',
          'Favorites',
        ];

        if (focusedZone === 'categories') {
          if (direction === 'down') {
            setFocusedZone('channels');
            return;
          }
          if (direction === 'left' || direction === 'right') {
            const idx = categoryOrder.indexOf(selectedCategory);
            const nextIdx =
              direction === 'right'
                ? Math.min(categoryOrder.length - 1, idx + 1)
                : Math.max(0, idx - 1);
            setSelectedCategory(categoryOrder[nextIdx]);
            return;
          }
          return;
        }

        const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
        let columns = 6;
        if (gridDensity === 'detailed') {
          columns = w >= 1024 ? 4 : w >= 768 ? 3 : w >= 640 ? 2 : 1;
        } else {
          columns = w >= 1280 ? 6 : w >= 1024 ? 5 : w >= 768 ? 4 : w >= 640 ? 3 : 2;
        }

        if (direction === 'up') {
          if (focusedChannelIndex < columns) {
            setFocusedZone('categories');
          } else {
            setFocusedChannelIndex((prev) => Math.max(0, prev - columns));
          }
        } else if (direction === 'down') {
          setFocusedChannelIndex((prev) =>
            Math.min(Math.max(0, filteredChannels.length - 1), prev + columns)
          );
        } else if (direction === 'left') {
          setFocusedChannelIndex((prev) => Math.max(0, prev - 1));
        } else if (direction === 'right') {
          setFocusedChannelIndex((prev) =>
            Math.min(Math.max(0, filteredChannels.length - 1), prev + 1)
          );
        }
      } else if (activeScreen === 'movies') {
        if (direction === 'left') {
          setFocusedMovieIndex((prev) => Math.max(0, prev - 1));
        } else if (direction === 'right') {
          setFocusedMovieIndex((prev) => Math.min(movies.length - 1, prev + 1));
        } else if (direction === 'up') {
          setFocusedMovieIndex((prev) => Math.max(0, prev - 3));
        } else if (direction === 'down') {
          setFocusedMovieIndex((prev) => Math.min(movies.length - 1, prev + 3));
        }
      }
    },
    [activeScreen, focusedChannelIndex, focusedMovieIndex, focusedZone, filteredChannels.length, movies.length, gridDensity, selectedCategory]
  );

  // D-pad Select (OK)
  const handleDpadSelect = useCallback(() => {
    soundEffects.playSelectChime();
    if (activeScreen === 'channels' && filteredChannels.length > 0) {
      const selected = filteredChannels[focusedChannelIndex];
      if (selected) {
        handleSelectChannel(selected);
      }
    } else if (activeScreen === 'movies' && movies.length > 0) {
      const selected = movies[focusedMovieIndex];
      if (selected) {
        setActivePlayerItem({ item: selected, type: 'movie' });
        setIsPlayerMinimized(false);
      }
    }
  }, [activeScreen, filteredChannels, focusedChannelIndex, focusedMovieIndex, movies, handleSelectChannel]);

  // Back action
  const handleDpadBack = useCallback(() => {
    soundEffects.playBackTone();
    if (isShortcutsOpen) {
      setIsShortcutsOpen(false);
    } else if (activePlayerItem) {
      setActivePlayerItem(null);
      setIsPlayerMinimized(false);
    } else if (activeScreen !== 'channels') {
      setActiveScreen('channels');
    }
  }, [isShortcutsOpen, activePlayerItem, activeScreen]);

  // Keyboard Event Listener for Android TV Remote / Keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid intercepting inside textarea / input fields
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        if (e.key === 'Escape') {
          target.blur();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          handleDpadNavigate('up');
          break;
        case 'ArrowDown':
          e.preventDefault();
          handleDpadNavigate('down');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleDpadNavigate('left');
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleDpadNavigate('right');
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          handleDpadSelect();
          break;
        case 'Escape':
        case 'Backspace':
          e.preventDefault();
          handleDpadBack();
          break;
        case 'PageUp':
          e.preventDefault();
          handlePrevChannel();
          break;
        case 'PageDown':
          e.preventDefault();
          handleNextChannel();
          break;
        case 'q':
        case 'Q':
          e.preventDefault();
          handleRecallChannel();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          if (activePlayerItem) {
            setIsPlayerMinimized((prev) => !prev);
          }
          break;
        case '?':
          e.preventDefault();
          setIsShortcutsOpen((prev) => !prev);
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          setIsRemoteOpen((prev) => !prev);
          break;
        case 'y':
        case 'Y':
          e.preventDefault();
          soundEffects.playSelectChime();
          setIsYouTubeLiveModalOpen((prev) => !prev);
          break;
        case 'a':
        case 'A':
          if (!activePlayerItem) {
            e.preventDefault();
            soundEffects.playNavTick();
            const modes: ScreenSizeMode[] = ['auto', 'fill', 'stretch', '16:9', '4:3'];
            const nextIndex = (modes.indexOf(screenSizeMode) + 1) % modes.length;
            handleSetScreenSizeMode(modes[nextIndex]);
          }
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          if (activePlayerItem) {
            if (activePlayerItem.type === 'channel') {
              handleToggleFavoriteChannel(activePlayerItem.item.id);
            } else {
              handleToggleFavoriteMovie(activePlayerItem.item.id);
            }
          }
          break;
        default:
          // Check digit keys 0-9
          if (e.key >= '0' && e.key <= '9') {
            e.preventDefault();
            handleNumberInput(parseInt(e.key, 10));
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleDpadNavigate,
    handleDpadSelect,
    handleDpadBack,
    handleNextChannel,
    handlePrevChannel,
    handleRecallChannel,
    handleNumberInput,
    activePlayerItem,
  ]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] flex flex-col font-sans selection:bg-orange-500 selection:text-black">
      {/* Top TV Navigation Bar */}
      <TVNavbar
        activeScreen={activeScreen}
        onSelectScreen={(screen) => {
          soundEffects.playNavTick();
          setActiveScreen(screen);
        }}
        favoritesCount={favoritesCount}
        channelsCount={channels.filter((c) => !c.isHidden).length}
        moviesCount={movies.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isRemoteOpen={isRemoteOpen}
        onToggleRemote={() => setIsRemoteOpen(!isRemoteOpen)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onOpenYouTubeLive={() => {
          soundEffects.playSelectChime();
          setIsYouTubeLiveModalOpen(true);
        }}
        focusedIndex={0}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 lg:px-6 py-2 sm:py-2.5">
        {/* Direct Numeric Tuning Banner Overlay */}
        {tuningBanner && (
          <div className="fixed top-20 right-8 z-50 animate-bounce bg-[#121212] border-2 border-orange-500 text-white px-5 py-3 rounded-lg shadow-2xl flex items-center gap-3 font-mono">
            <Radio className="w-5 h-5 text-orange-400 animate-pulse" />
            <div>
              <span className="text-xs text-orange-400 font-bold block">
                TUNING TO CHANNEL
              </span>
              <span className="text-lg font-bold font-mono">
                CH {String(tuningBanner.number).padStart(2, '0')}{' '}
                {tuningBanner.name ? `- ${tuningBanner.name}` : '(Searching...)'}
              </span>
            </div>
          </div>
        )}

        {/* View 1: Live TV Channels */}
        {activeScreen === 'channels' && (
          <ChannelGrid
            channels={filteredChannels}
            allChannels={channels}
            recentChannels={recentChannels}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              soundEffects.playNavTick();
              setSelectedCategory(cat);
              setFocusedZone('channels');
            }}
            onSelectChannel={(ch) => {
              soundEffects.playSelectChime();
              handleSelectChannel(ch);
            }}
            onToggleFavorite={handleToggleFavoriteChannel}
            focusedChannelIndex={focusedChannelIndex}
            focusedZone={focusedZone}
            density={gridDensity}
            onChangeDensity={handleSetGridDensity}
            sortOption={channelSort}
            onChangeSort={handleSetChannelSort}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onResetFilters={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          />
        )}

        {/* View 2: Telugu Movies */}
        {activeScreen === 'movies' && (
          <MoviesGrid
            movies={movies}
            onSelectMovie={(movie) => {
              soundEffects.playSelectChime();
              setActivePlayerItem({ item: movie, type: 'movie' });
              setIsPlayerMinimized(false);
            }}
            onToggleFavoriteMovie={handleToggleFavoriteMovie}
            focusedMovieIndex={focusedMovieIndex}
          />
        )}

        {/* View 3: Favorites Screen */}
        {activeScreen === 'favorites' && (
          <div className="space-y-6 pb-12">
            <div className="flex items-center gap-3 bg-[#121212] border border-white/5 p-4 rounded-xl">
              <div className="p-2.5 rounded-lg bg-white/10 text-orange-400">
                <Star className="w-5 h-5 fill-orange-400" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight font-mono uppercase">
                  Your Favorite Channels &amp; Movies
                </h2>
                <p className="text-xs text-white/50">
                  Quick access to all your pinned Telugu broadcasts and cinema classics.
                </p>
              </div>
            </div>

            {/* Favorite Channels */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono uppercase">
                <Tv className="w-4 h-4 text-orange-400" />
                <span>Favorite Live TV Channels ({channels.filter((c) => c.isFavorite && !c.isHidden).length})</span>
              </h3>
              <ChannelGrid
                channels={channels.filter((c) => c.isFavorite && !c.isHidden)}
                selectedCategory="All"
                onSelectCategory={() => {}}
                onSelectChannel={(ch) => {
                  soundEffects.playSelectChime();
                  handleSelectChannel(ch);
                }}
                onToggleFavorite={handleToggleFavoriteChannel}
                focusedChannelIndex={0}
                focusedZone="channels"
                density={gridDensity}
                onChangeDensity={handleSetGridDensity}
                hideCategoryBar={true}
              />
            </div>
          </div>
        )}

        {/* View 4: Given Notepad & IPTV Configuration */}
        {activeScreen === 'notepad' && (
          <NotepadConfig
            notepadText={notepadText}
            onSaveNotepadText={handleSaveNotepadText}
            channels={channels}
            onUpdateChannels={handleUpdateChannels}
            onResetToDefault={handleResetToDefault}
          />
        )}

        {/* View 5: TV Guide (EPG) */}
        {activeScreen === 'guide' && (
          <EPGGuide
            channels={channels}
            onSelectChannel={(ch) => {
              handleSelectChannel(ch);
            }}
          />
        )}

        {/* View 6: Settings */}
        {activeScreen === 'settings' && (
          <TVSettings
            soundEnabled={soundEnabled}
            onToggleSound={setSoundEnabled}
            autoFullscreen={autoFullscreen}
            onToggleAutoFullscreen={handleToggleAutoFullscreen}
            screenSizeMode={screenSizeMode}
            onChangeScreenSizeMode={handleSetScreenSizeMode}
            onResetAll={handleResetToDefault}
            onOpenShortcuts={() => setIsShortcutsOpen(true)}
            onOpenTesting={() => setActiveScreen('testing')}
            onOpenYouTubeLive={() => {
              soundEffects.playSelectChime();
              setIsYouTubeLiveModalOpen(true);
            }}
          />
        )}

        {/* View 7: TV Testing, Security Pentest & USB APK Hub */}
        {activeScreen === 'testing' && (
          <TVTestingAndExport
            channels={channels}
            notepadText={notepadText}
            onClose={() => setActiveScreen('channels')}
          />
        )}
      </main>

      {/* Android TV Video Player Overlay (Full View) */}
      {activePlayerItem && !isPlayerMinimized && (
        <TVPlayer
          item={activePlayerItem.item}
          itemType={activePlayerItem.type}
          channels={channels.filter((c) => !c.isHidden)}
          recentChannels={recentChannels}
          previousChannel={previousChannel}
          autoFullscreen={autoFullscreen}
          initialScreenSize={screenSizeMode}
          onToggleAutoFullscreen={handleToggleAutoFullscreen}
          onClose={() => {
            setActivePlayerItem(null);
            setIsPlayerMinimized(false);
          }}
          onMinimize={() => setIsPlayerMinimized(true)}
          onNextChannel={handleNextChannel}
          onPrevChannel={handlePrevChannel}
          onRecallChannel={handleRecallChannel}
          onSelectChannel={handleSelectChannel}
          onStreamResolved={handleStreamResolved}
          onToggleFavorite={() => {
            if (activePlayerItem.type === 'channel') {
              handleToggleFavoriteChannel(activePlayerItem.item.id);
            } else {
              handleToggleFavoriteMovie(activePlayerItem.item.id);
            }
          }}
          isFavorite={
            activePlayerItem.type === 'channel'
              ? !!channels.find((c) => c.id === activePlayerItem.item.id)?.isFavorite
              : !!movies.find((m) => m.id === activePlayerItem.item.id)?.isFavorite
          }
        />
      )}

      {/* Floating In-App Mini Player (when browsing guide/channels/settings while streaming) */}
      {activePlayerItem && isPlayerMinimized && (
        <MiniPlayer
          item={activePlayerItem.item}
          itemType={activePlayerItem.type}
          onMaximize={() => setIsPlayerMinimized(false)}
          onClose={() => {
            setActivePlayerItem(null);
            setIsPlayerMinimized(false);
          }}
          onNextChannel={handleNextChannel}
          onPrevChannel={handlePrevChannel}
          onToggleFavorite={() => {
            if (activePlayerItem.type === 'channel') {
              handleToggleFavoriteChannel(activePlayerItem.item.id);
            } else {
              handleToggleFavoriteMovie(activePlayerItem.item.id);
            }
          }}
          isFavorite={
            activePlayerItem.type === 'channel'
              ? !!channels.find((c) => c.id === activePlayerItem.item.id)?.isFavorite
              : !!movies.find((m) => m.id === activePlayerItem.item.id)?.isFavorite
          }
        />
      )}

      {/* Android TV Virtual Remote Controller */}
      <TVRemote
        isOpen={isRemoteOpen}
        onClose={() => setIsRemoteOpen(false)}
        onNavigate={handleDpadNavigate}
        onSelect={handleDpadSelect}
        onBack={handleDpadBack}
        onHome={() => {
          soundEffects.playNavTick();
          setActivePlayerItem(null);
          setIsPlayerMinimized(false);
          setActiveScreen('channels');
        }}
        onMenu={() => {
          soundEffects.playNavTick();
          setActiveScreen('notepad');
        }}
        onChannelChange={(delta) => {
          if (delta > 0) handleNextChannel();
          else handlePrevChannel();
        }}
        onVolumeChange={() => {
          soundEffects.playNavTick();
        }}
        onToggleMute={() => {
          soundEffects.playNavTick();
        }}
        onToggleFavorite={() => {
          if (activePlayerItem) {
            if (activePlayerItem.type === 'channel') {
              handleToggleFavoriteChannel(activePlayerItem.item.id);
            } else {
              handleToggleFavoriteMovie(activePlayerItem.item.id);
            }
          } else if (activeScreen === 'channels' && filteredChannels[focusedChannelIndex]) {
            handleToggleFavoriteChannel(filteredChannels[focusedChannelIndex].id);
          }
        }}
        onNumberPress={handleNumberInput}
        onRecall={handleRecallChannel}
        onMinimize={() => {
          if (activePlayerItem) {
            setIsPlayerMinimized((prev) => !prev);
          }
        }}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        isMuted={false}
      />

      {/* Keyboard / TV Remote Shortcuts Modal Guide */}
      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* YouTube Live Streams Explorer & Channel Hub */}
      <YouTubeLiveModal
        isOpen={isYouTubeLiveModalOpen}
        onClose={() => setIsYouTubeLiveModalOpen(false)}
        onPlayLiveStream={(channel) => {
          setIsYouTubeLiveModalOpen(false);
          handleSelectChannel(channel);
        }}
        onAddChannel={(channel) => {
          handleAddYouTubeChannel(channel);
        }}
        existingChannels={channels}
      />

      {/* Network Connectivity / Offline Indicator */}
      <OfflineIndicator />
    </div>
  );
}
