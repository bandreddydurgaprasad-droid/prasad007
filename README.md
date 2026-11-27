# Telugu Ultra TV

An Android TV & PWA streaming application for Telugu Live TV channels and classic Telugu cinema, featuring 10-foot D-pad remote navigation, HLS/YouTube live playback, Electronic Program Guide (EPG), and customizable Notepad/M3U channel lists.

## Features

- **Live Telugu TV Grid**: Categorized channels across News, Cable TV, Kids, Music, Devotional, Education, Entertainment, Movies, and Favorites with Fit, Compact, and Detailed card views plus Default, A–Z, and Channel-number sorting.
- **Multi-Engine Player**: Supports direct `.m3u8` HLS streams (`hls.js`), YouTube IFrame Player API + YouTube Data API v3 live stream resolution, and sandboxed web portals.
- **Android TV D-Pad & Keyboard Controls**: Navigate grids with Arrow keys, tune directly with digit keys (`0–9`), toggle the on-screen remote (`R`), recall previous channel (`Q`), or open the shortcuts guide (`?`).
- **Notepad & M3U Configuration**: Add, reorder, hide, import, or export `.m3u` channel lists directly in the UI with strict URL protocol validation (`http:` / `https:`).
- **PWA & Android TV Export**: Installable Progressive Web App with offline caching plus M3U/Notepad/AndroidManifest export in **TV Lab & APK**.

## Local Development

```bash
npm install
npm run dev
```

Run typechecking, channel source verification, and production build:

```bash
npm run check
npx tsx scripts/verify-channels.ts
```

## Environment Variables

See `.env.example` for optional configuration:
- `YOUTUBE_API_KEY`: Optional server-side YouTube Data API v3 key for live stream discovery and viewer counts (can also be configured in **Settings**).
- `VITE_BASE_PATH`: Optional base path for subpath static deployments (defaults to `/`).
