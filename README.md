# SyncStream

A desktop music player for a self-hosted [Emby](https://emby.media) media server, built with **Tauri 2**, **SvelteKit** and **TypeScript**.

> **Status: early work in progress.** Browsing works; playback is not built yet.

## What works so far

- Lists every music artist from the Emby library
- Artist pages (`/artists/[artistId]`) with that artist's albums
- Click an album to load its tracks
- Sidebar layout with back/forward buttons ([Lucide](https://lucide.dev) icons); the sidebar links are placeholders for now
- Typed Emby API responses (`src/types/api.ts`: artists, albums, tracks)
- Data loads in SvelteKit `load` functions, not in `onMount`

## Planned

- Audio playback and a queue
- Configurable server address and sign-in (instead of the hard-coded values below)

## Tech stack

- [Tauri 2](https://tauri.app) (Rust shell) with the opener plugin
- SvelteKit 2 + Svelte 5, `adapter-static` (SPA bundled into the app)
- TypeScript, Vite 6, `svelte-check`

## Getting started

Prerequisites: Node.js, Rust and the [Tauri system dependencies](https://tauri.app/start/prerequisites/) for your OS, plus an Emby server.

1. Create a `.env` file with an Emby API key:
   ```bash
   VITE_API_KEY=your-emby-api-key
   ```
2. Set your server address in `src/helpers/helpers.ts` (`embyAddress`).
3. Run:
   ```bash
   npm install
   npm run tauri dev     # desktop app with hot reload
   npm run check         # type-check
   npm run tauri build   # installers for your platform
   ```

## License

GPL-3.0 (see [LICENSE](LICENSE)). Note: `package.json` still says MIT; the two should be made to match.
