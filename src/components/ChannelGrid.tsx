import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Star,
  Radio,
  Sparkles,
  Tv,
  Tv2,
  Maximize2,
  Grid3X3,
  LayoutGrid,
  History,
  GraduationCap,
  Music,
  Film,
  Smile,
  ArrowUpDown,
  Search,
  X
} from 'lucide-react';
import { Channel, ChannelCategory, ChannelSortOption } from '../types';
import { generateLogoUrl } from '../data/defaultChannels';

export type GridDensity = 'fit' | 'compact' | 'detailed';

interface ChannelGridProps {
  channels: Channel[];
  allChannels?: Channel[];
  recentChannels?: Channel[];
  selectedCategory: ChannelCategory;
  onSelectCategory: (cat: ChannelCategory) => void;
  onSelectChannel: (channel: Channel) => void;
  onToggleFavorite: (channelId: string, e?: React.MouseEvent) => void;
  focusedChannelIndex: number;
  focusedZone: 'categories' | 'channels';
  density?: GridDensity;
  onChangeDensity?: (density: GridDensity) => void;
  sortOption?: ChannelSortOption;
  onChangeSort?: (sort: ChannelSortOption) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  hideCategoryBar?: boolean;
  onResetFilters?: () => void;
}

const CATEGORIES: ChannelCategory[] = [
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

function getStreamSourceLabel(channel: Channel): string {
  if (channel.streamType === 'hls') return 'HLS';
  if (channel.streamType === 'youtube') return 'YouTube';
  return 'Web TV';
}

export const ChannelGrid: React.FC<ChannelGridProps> = ({
  channels,
  allChannels,
  recentChannels = [],
  selectedCategory,
  onSelectCategory,
  onSelectChannel,
  onToggleFavorite,
  focusedChannelIndex,
  focusedZone,
  density: controlledDensity,
  onChangeDensity,
  sortOption = 'Default',
  onChangeSort,
  searchQuery = '',
  onSearchChange,
  hideCategoryBar = false,
  onResetFilters,
}) => {
  const [internalDensity, setInternalDensity] = useState<GridDensity>('fit');
  const currentDensity = controlledDensity || internalDensity;

  const displayChannels = channels;

  const categoryCounts = useMemo(() => {
    const base = (allChannels || channels).filter((c) => !c.isHidden);
    const counts: Record<string, number> = {
      All: base.length,
      Favorites: base.filter((c) => c.isFavorite).length,
    };
    for (const ch of base) {
      counts[ch.category] = (counts[ch.category] || 0) + 1;
    }
    return counts;
  }, [allChannels, channels]);

  // Keep D-pad / keyboard focused card visible in viewport
  useEffect(() => {
    if (focusedZone !== 'channels') return;
    const focused = displayChannels[focusedChannelIndex];
    if (!focused) return;
    const el = document.getElementById(`channel-card-${focused.id}`);
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [focusedChannelIndex, focusedZone, displayChannels]);

  const setDensity = (d: GridDensity) => {
    if (onChangeDensity) {
      onChangeDensity(d);
    } else {
      setInternalDensity(d);
    }
  };

  return (
    <div id="tv-channel-section" className="space-y-3 pb-10">
      {/* Mobile Search Bar (Navbar hides search below md) */}
      {onSearchChange && !hideCategoryBar && (
        <div className="md:hidden relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search channels by name, category, or number..."
            className="w-full bg-[#0E0E0E] border border-white/10 rounded-xl pl-9 pr-9 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Top Controls Bar: Category Tabs + Sort + View Density */}
      {!hideCategoryBar && (
        <div className="flex items-center justify-between gap-2.5 bg-[#0A0A0A] p-2 sm:p-2.5 rounded-xl border border-white/10 flex-wrap lg:flex-nowrap">
          {/* Category Navigation Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none flex-1 min-w-0">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const isCategoryFocused = focusedZone === 'categories' && isSelected;
              const count = categoryCounts[cat] ?? 0;

              return (
                <button
                  key={cat}
                  id={`cat-pill-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onSelectCategory(cat)}
                  className={`h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap shrink-0 select-none ${
                    isSelected
                      ? 'bg-[#F8F9FA] text-neutral-900 shadow-md font-bold border border-neutral-200 ring-2 ring-orange-500/40'
                      : 'bg-[#141414] text-[#E0E0E0]/80 hover:text-white hover:bg-white/10 border border-white/5'
                  } ${isCategoryFocused ? 'ring-2 ring-orange-500 scale-[1.03]' : ''}`}
                >
                  {cat === 'All' && <Tv className="w-3.5 h-3.5 text-orange-500 shrink-0" />}
                  {cat === 'News' && <Radio className="w-3.5 h-3.5 text-red-400 shrink-0" />}
                  {cat === 'Cable TV' && <Tv2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                  {cat === 'Kids' && <Smile className="w-3.5 h-3.5 text-yellow-400 shrink-0" />}
                  {cat === 'Music' && <Music className="w-3.5 h-3.5 text-purple-400 shrink-0" />}
                  {cat === 'Devotional' && <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                  {cat === 'Education' && <GraduationCap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  {cat === 'Entertainment' && <Film className="w-3.5 h-3.5 text-pink-400 shrink-0" />}
                  {cat === 'Movies' && <Film className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
                  {cat === 'Favorites' && <Star className="w-3.5 h-3.5 fill-current text-orange-500 shrink-0" />}
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] font-mono tabular-nums ${
                      isSelected ? 'text-neutral-600 font-bold' : 'text-white/40'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort, Channel Count & View Density Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono tabular-nums font-semibold text-white/55 px-2 py-1 hidden xl:inline whitespace-nowrap">
              {displayChannels.length} {displayChannels.length === 1 ? 'Channel' : 'Channels'}
            </span>

            {onChangeSort && (
              <div className="flex items-center gap-1 bg-[#121212] border border-white/10 rounded-lg px-2 h-8">
                <ArrowUpDown className="w-3 h-3 text-orange-400 shrink-0" />
                <select
                  id="channel-sort-select"
                  value={sortOption}
                  onChange={(e) => onChangeSort(e.target.value as ChannelSortOption)}
                  aria-label="Sort channels"
                  className="bg-transparent text-[11px] font-semibold text-white/85 focus:outline-none cursor-pointer pr-1"
                >
                  <option value="Default" className="bg-[#121212] text-white">Order: Default</option>
                  <option value="Alphabetical" className="bg-[#121212] text-white">Order: A–Z</option>
                  <option value="Number-based" className="bg-[#121212] text-white">Order: Ch #</option>
                </select>
              </div>
            )}

            {/* View Density / Card Size Switcher */}
            <div className="flex items-center bg-[#121212] border border-white/10 rounded-lg p-0.5 h-8">
              <button
                id="btn-density-fit"
                onClick={() => setDensity('fit')}
                className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  currentDensity === 'fit'
                    ? 'bg-orange-500 text-black font-bold shadow'
                    : 'text-white/60 hover:text-white'
                }`}
                title="Fit to screen (Dense grid)"
              >
                <Maximize2 className="w-3 h-3" />
                <span className="hidden sm:inline">Fit</span>
              </button>
              <button
                id="btn-density-compact"
                onClick={() => setDensity('compact')}
                className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  currentDensity === 'compact'
                    ? 'bg-orange-500 text-black font-bold shadow'
                    : 'text-white/60 hover:text-white'
                }`}
                title="Compact tiles"
              >
                <Grid3X3 className="w-3 h-3" />
                <span className="hidden sm:inline">Compact</span>
              </button>
              <button
                id="btn-density-detailed"
                onClick={() => setDensity('detailed')}
                className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  currentDensity === 'detailed'
                    ? 'bg-orange-500 text-black font-bold shadow'
                    : 'text-white/60 hover:text-white'
                }`}
                title="Detailed cards with EPG"
              >
                <LayoutGrid className="w-3 h-3" />
                <span className="hidden sm:inline">Cards</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recently Watched Quick Strip */}
      {recentChannels.length > 0 && selectedCategory === 'All' && !searchQuery && !hideCategoryBar && (
        <div className="bg-[#0D0D0D] border border-white/5 rounded-xl px-3 py-2 flex items-center gap-3 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-orange-400 shrink-0 pr-2 border-r border-white/10">
            <History className="w-3.5 h-3.5" />
            <span>Recent</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
            {recentChannels.map((ch) => (
              <button
                key={`recent-${ch.id}`}
                onClick={() => onSelectChannel(ch)}
                className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-xs font-medium text-white/90 shrink-0 transition-all hover:border-orange-500/40"
              >
                <span className="font-mono tabular-nums text-[10px] text-orange-400 font-bold">
                  {String(ch.number).padStart(2, '0')}
                </span>
                <span className="truncate max-w-[130px]">{ch.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Channel Cards Grid */}
      {displayChannels.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 bg-[#121212] rounded-xl border border-white/10 text-center px-4">
          <Tv2 className="w-10 h-10 text-neutral-500 mb-3" />
          <h3 className="text-base font-bold text-neutral-200 mb-1">No Channels Found</h3>
          <p className="text-xs text-neutral-400 max-w-md mb-4">
            No channels match your current category or search query. Adjust your filters or add streams in Notepad &amp; IPTV.
          </p>
          {onResetFilters && (selectedCategory !== 'All' || searchQuery.trim() !== '') && (
            <button
              onClick={onResetFilters}
              className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold transition-colors"
            >
              Show All Channels
            </button>
          )}
        </div>
      ) : currentDensity === 'fit' ? (
        /* Fit to Screen: Dense scannable grid */
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
          {displayChannels.map((channel, index) => {
            const isFocused = focusedZone === 'channels' && focusedChannelIndex === index;

            return (
              <div
                key={channel.id}
                id={`channel-card-${channel.id}`}
                onClick={() => onSelectChannel(channel)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectChannel(channel);
                  }
                }}
                className={`group relative flex items-center gap-2.5 bg-[#121212] rounded-xl px-2.5 py-2 min-h-[56px] transition-all duration-150 cursor-pointer text-left overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  isFocused
                    ? 'border-2 border-orange-500 shadow-xl shadow-orange-500/20 bg-[#1a1a1a] z-10'
                    : 'border border-white/10 hover:border-orange-500/50 hover:bg-[#171717]'
                }`}
              >
                {/* Channel Number */}
                <span className="font-mono tabular-nums text-[10px] font-bold text-orange-400 w-5 text-right shrink-0">
                  {String(channel.number).padStart(2, '0')}
                </span>

                {/* Channel Logo */}
                <div className="w-9 h-9 rounded-lg bg-[#080808] p-0.5 border border-white/10 shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={channel.logo}
                    alt={channel.name}
                    className="w-full h-full object-contain rounded-md"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = generateLogoUrl(channel.name, '#ea580c');
                    }}
                  />
                </div>

                {/* Channel Title & Clean Unboxed Metadata */}
                <div className="min-w-0 flex-1 flex flex-col justify-center">
                  <h4 className="text-xs font-bold text-white truncate tracking-tight group-hover:text-orange-400 transition-colors leading-tight">
                    {channel.name}
                  </h4>
                  <div className="flex items-center gap-1 text-[10px] text-white/50 leading-none mt-1 truncate">
                    <span className="truncate">{channel.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0">{channel.quality}</span>
                  </div>
                </div>

                {/* Favorite Star */}
                <button
                  id={`fav-btn-${channel.id}`}
                  onClick={(e) => onToggleFavorite(channel.id, e)}
                  className={`p-1.5 rounded-md transition-colors shrink-0 ${
                    channel.isFavorite
                      ? 'text-orange-400 hover:text-orange-300'
                      : 'text-white/20 hover:text-white/70'
                  }`}
                  title={channel.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                  aria-label={`Toggle favorite for ${channel.name}`}
                >
                  <Star className={`w-3.5 h-3.5 ${channel.isFavorite ? 'fill-orange-400' : ''}`} />
                </button>
              </div>
            );
          })}
        </div>
      ) : currentDensity === 'compact' ? (
        /* Compact Grid: Balanced medium tiles */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
          {displayChannels.map((channel, index) => {
            const isFocused = focusedZone === 'channels' && focusedChannelIndex === index;

            return (
              <div
                key={channel.id}
                id={`channel-card-${channel.id}`}
                onClick={() => onSelectChannel(channel)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectChannel(channel);
                  }
                }}
                className={`group relative flex flex-col justify-between bg-[#121212] rounded-xl p-3 min-h-[104px] transition-all duration-150 cursor-pointer text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  isFocused
                    ? 'border-2 border-orange-500 shadow-xl shadow-orange-500/20 bg-[#181818] z-10'
                    : 'border border-white/10 hover:border-orange-500/40 hover:bg-[#161616]'
                }`}
              >
                {/* Top Row: Channel Number, Quality, Favorite */}
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="font-mono tabular-nums text-[11px] font-bold text-orange-400">
                    CH {String(channel.number).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-white/50">
                      {getStreamSourceLabel(channel)}
                    </span>
                    <button
                      id={`fav-btn-${channel.id}`}
                      onClick={(e) => onToggleFavorite(channel.id, e)}
                      className={`p-1 rounded transition-colors ${
                        channel.isFavorite
                          ? 'text-orange-400'
                          : 'text-white/25 hover:text-white/70'
                      }`}
                      title={channel.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                      aria-label={`Toggle favorite for ${channel.name}`}
                    >
                      <Star className={`w-3.5 h-3.5 ${channel.isFavorite ? 'fill-orange-400' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Middle: Logo & Name */}
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg bg-[#080808] p-1 border border-white/10 shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={channel.logo}
                      alt={channel.name}
                      className="w-full h-full object-contain rounded"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = generateLogoUrl(channel.name, '#ea580c');
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-white truncate tracking-tight group-hover:text-orange-400 transition-colors">
                      {channel.name}
                    </h4>
                    <div className="flex items-center gap-1 text-[10px] text-white/50 truncate mt-0.5">
                      <span className="truncate">{channel.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{channel.quality}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Detailed Cards (4 Columns on Desktop) */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {displayChannels.map((channel, index) => {
            const isFocused = focusedZone === 'channels' && focusedChannelIndex === index;

            return (
              <div
                key={channel.id}
                id={`channel-card-${channel.id}`}
                onClick={() => onSelectChannel(channel)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectChannel(channel);
                  }
                }}
                className={`group relative flex flex-col justify-between bg-[#121212] rounded-xl p-4 min-h-[164px] transition-all duration-150 cursor-pointer text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  isFocused
                    ? 'border-2 border-orange-500 shadow-2xl shadow-orange-500/20 bg-[#171717] z-10'
                    : 'border border-white/10 hover:border-orange-500/40 hover:bg-[#161616]'
                }`}
              >
                {/* Top Header Row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-white/60">
                    <span className="font-bold text-orange-400">
                      CH {String(channel.number).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{channel.quality}</span>
                    <span aria-hidden="true">·</span>
                    <span>{getStreamSourceLabel(channel)}</span>
                  </div>

                  <button
                    id={`fav-btn-${channel.id}`}
                    onClick={(e) => onToggleFavorite(channel.id, e)}
                    className={`p-1 rounded-md transition-colors ${
                      channel.isFavorite
                        ? 'text-orange-400 hover:text-orange-300'
                        : 'text-white/30 hover:text-white/75'
                    }`}
                    title={channel.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    aria-label={`Toggle favorite for ${channel.name}`}
                  >
                    <Star className={`w-4 h-4 ${channel.isFavorite ? 'fill-orange-400' : ''}`} />
                  </button>
                </div>

                {/* Channel Center Logo & Title */}
                <div className="flex items-center gap-3 my-1">
                  <div className="w-12 h-12 rounded-lg bg-[#080808] p-1.5 border border-white/10 shrink-0 flex items-center justify-center overflow-hidden group-hover:border-orange-500/50 transition-colors">
                    <img
                      src={channel.logo}
                      alt={channel.name}
                      className="w-full h-full object-contain rounded-md"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = generateLogoUrl(channel.name, '#ea580c');
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-white truncate tracking-tight group-hover:text-orange-400 transition-colors">
                      {channel.name}
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5 truncate">
                      {channel.category} · {channel.language}
                    </p>
                  </div>
                </div>

                {/* Bottom EPG Guide snippet & Play Action */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <p className="text-[11px] text-white/60 truncate flex-1">
                    {channel.epgCurrent || 'Live Broadcast Transmission'}
                  </p>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                      isFocused
                        ? 'bg-orange-500 text-black shadow-md shadow-orange-500/30'
                        : 'bg-white/10 text-white group-hover:bg-orange-500 group-hover:text-black'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
