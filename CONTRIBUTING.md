<div align="center">

**Developed by Syed Muhammad Tayyab**

# Contributing to Earth Wonders Atlas

</div>

Thanks for wanting to help!

## Ground rules
- Keep it **front-end only**: HTML, CSS and vanilla JavaScript, with libraries stored in `lib/`.
- Keep the **bright white theme with colourful gradients**.
- Every new photo needs a record in `js/data.js` and must come from a source whose license allows it (for example, Unsplash).

## Workflow
1. Fork the repo and create a branch: `git checkout -b feature/short-name`
2. Serve locally: `npx serve .` or `python -m http.server 8080`
3. Test at 1920, 1440, 860 and 390 px widths, and with reduced motion turned on.
4. Commit with a clear message, such as `feat: add waterfall chapter` or `fix: lightbox focus`
5. Open a pull request and fill in the template.

## Adding photos
- Full size: `img/pNNN.jpg`, max 1280 px, JPEG quality around 72
- Thumbnail: `img/t/pNNN.jpg`, max 560 px
- Record in `js/data.js`: `{n, c, t, p, d, id, r}`, which is number, chapter, title, place, caption, Unsplash id and width/height ratio.

## Code style
- 2-space indentation and LF line endings (see `.editorconfig` and `.gitattributes`)
- Escape any text inserted into HTML with the `esc()` helper
