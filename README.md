# Sanyam Jain · Portfolio

One static GitHub Pages site, with two independent entry points:

| URL | Experience |
| --- | --- |
| `/` | Windows 7 Aero desktop with a centered, replayable introduction and a working portfolio Explorer. |
| `/recruiter/` | A monochrome, printable profile with experience, current work, projects, contact details and both résumés. |

Run `python3 -m http.server 8000` from the repository root. Visit `http://localhost:8000/` or `http://localhost:8000/recruiter/`. Serve over HTTP (rather than opening a file URL) so browsers can load the external SVG icons. To deploy, configure GitHub Pages to serve the publishing branch’s **root** directory. No build, external fonts, or runtime dependencies are required.

## Layout

```text
index.html                  Desktop entry
profile.js                  Profile content shared by both views
recruiter/index.html        Recruiter entry
desktop.html, recruiter.html  Redirects for old bookmarks
assets/
  css/                      Per-view styles

  js/desktop.js             Explorer, taskbar and welcome tour
  js/audio.js               Startup playback and autoplay fallback
  js/recruiter.js           Recruiter sections
  images/                   Wallpaper, Start orb and SVG shell icons
  audio/                    Supplied startup MP3
  resumes/                  Downloadable AI and backend PDFs
docs/references/            Supplied desktop screenshot (design reference only)
```

## Update your profile

Edit **[`profile.js`](profile.js)** in the repository root, then refresh `/` and `/recruiter/`. You do not need to edit either page or run a build.

- **Top of the file:** name, headline, summary, contact links, résumé links, and short capabilities. Use `\n` for a deliberate line break in the headline.
- **`sections`:** experience, projects, current work, education, leadership, and skills. To add an entry, copy an existing `{ title, meta, body }` block into the relevant `items` list. `meta` is for dates or technologies; `url` is optional. Keep existing section IDs unchanged.
- **`resumes`:** put replacement PDFs in `assets/resumes/`, then update `url` if the filename changes. Paths are relative to the repository root on both pages. The site does not regenerate the PDFs.
- **`welcome`:** the desktop tour’s separate conversational copy. The placeholder pixel character and scene props are in `index.html`. Start replays the introduction. Visitors can pause it, advance manually or dismiss it. Reduced-motion preferences disable the fade and sprite animation and pause automatic advancement.
- The desktop attempts the supplied startup sound on entry. When autoplay is blocked, the welcome window offers **Play startup sound**. The recruiter page never requests audio.
- The right-hand desktop shortcut opens `/recruiter/`. The recruiter footer links back to the desktop. The pinned document and mail icons open the résumé and contact folders.
