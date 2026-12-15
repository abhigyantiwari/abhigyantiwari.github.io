# Abhigyan Tiwari — portfolio

White cyber-brutalist portfolio with fourteen horizontally scrolling chapters, built with semantic HTML, CSS and a small Vite JavaScript entry. No WebGL or continuous animation.

## Development and deployment

Run `npm ci` and `npm run dev` to work locally. To publish to GitHub Pages, run `npm run build -- --outDir docs`, ensure `docs/.nojekyll` exists, and commit/push source plus `docs/` to `master`. Pages serves `master:/docs`.

Navigation supports native horizontal swipe/trackpad, mouse wheels, arrow keys, Page Up/Down, Home/End, direct anchors and previous/next buttons. Contact is the last chapter. All fonts and icons are served locally.

## Content and assets

- `index.html`: biography, project descriptions and layout.
- `src/certifications.js`: supplied credential links.
- `src/main.js`: navigation and labeled technology badges. Simple Icons supplies the available brand marks; a neutral stack symbol represents services without bundled brand marks.
- `public/Abhigyan-Tiwari-Resume.pdf`: the user's supplied resume.
- `public/images/`: 640, 960 and 1448 pixel WebP versions of the regenerated photograph.
- `design/paragliding-hd.png`: full-resolution AI-restored master, excluded from browser loading.
- `design/redesign-notes.md`: art direction and content provenance.

The original website is preserved on `archive-original-site`. The earlier Three.js office is preserved on `archive-3d-office`.
