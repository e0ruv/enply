# ENPLY desktop (Windows)

A small Electron window around the live ENPLY site (`https://e0ruv.github.io/enply/`).
The site itself is not bundled, so anything published to GitHub Pages shows up in the
desktop app on the next launch — no rebuild needed.

## Download

These two links always point at the newest build, so they can be kept as bookmarks:

- **Installer** — <https://github.com/e0ruv/enply/releases/latest/download/ENPLY-Setup.exe>
- **Portable** (no install) — <https://github.com/e0ruv/enply/releases/latest/download/ENPLY-Portable.exe>

Every build also stays in the [releases](https://github.com/e0ruv/enply/releases) page
under its version tag (`desktop-v<version>`).

## What the window does

- loads the live site, keeps its own window size between launches, dark native widgets
- links that leave the site open in the default browser instead of inside the window
- the keyboard's media keys (play/pause, next, previous) drive the player while ENPLY is
  playing or its window is in front; otherwise the keys stay with other apps
- a friendly page when the site cannot be reached, and `F5`/`Ctrl+R`, `F11`, `Ctrl +/-`
  shortcuts since the menu bar is hidden
- `window.enplyDesktop` (`{ isDesktop, platform }`) is available to the page read-only;
  the site itself needs nothing from it

## Build

The Windows `.exe` is built by GitHub Actions (`.github/workflows/build-exe.yml`,
`windows-latest`), started from the Actions tab ("Build Windows EXE" → "Run
workflow") or by pushing a `desktop-v*` tag.

A run makes both targets and puts them on the release for the version in
`desktop/package.json`:

- `ENPLY-Setup.exe` — installer with Start menu / desktop shortcut
- `ENPLY-Portable.exe` — single file, runs without installing

The two file names never carry a version, so the `releases/latest/download/...`
links above stay the same from build to build; the version lives in the release
name. Bump `version` in `package.json` when the shell itself changes. Site-only
changes (`index.html`, tracks) need no build at all, because the window shows the
live page.

## Run locally (any OS)

```bash
cd desktop
npm install
npm start
```

## Changing the address

`main.js` reads the site address from `ENPLY_URL`, falling back to the GitHub Pages
URL above. When a custom domain is connected (e.g. `https://enply.net`), either edit
`APP_URL` in `main.js` and rebuild, or start with `ENPLY_URL=https://enply.net`.
