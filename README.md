# Sanyam Jain · Portfolio OS

A static portfolio for GitHub Pages. Open `index.html` to choose an interface, or link directly to `recruiter.html` or `desktop.html`. No build step, accounts, or external asset services required.

- **Aero Desktop:** enter from either other page to hear the original startup chime. The pixel guide greets visitors automatically. The Start orb replays the tour; the adjacent menu contains both résumé PDFs. Choose a desktop shortcut to explore a section.
- **Recruiter View:** a printable one-page profile with section navigation, both résumés, and contact information.

Edit `profile.js` to update the sections in both views. Replace the placeholder guide artwork in `drawSprite()` and the tour dialogue in `desktop.js`. The wallpaper is `desktop-wallpaper.svg`.

For a local preview, run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`. To publish, serve the repository root through GitHub Pages; include both résumé PDFs.
