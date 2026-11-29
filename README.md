# Beyond Passkeys presenter notes

All slide text is in [slides.md](slides.md). Each `#` heading starts a slide;
the image below it is its preview. Notes are ordinary Markdown paragraphs, so
use `**bold**` or `*italics*` as needed. A comment before each note controls its
appearance: `<!-- p -->` (plain), `<!-- sub -->` (indented), `<!-- key -->`
(teal), `<!-- q -->` (amber), `<!-- warn -->` (coral), or `<!-- ex -->` (example).
Reorder complete slide sections to change the presentation order. Slide numbers
and navigation update automatically.

To edit a preview, replace its image in `assets/slides/` or change its path in
`slides.md`. JPEG, PNG, and WebP images work.

## Build locally

```sh
npm ci
npm run build
```

The build creates standalone `index.html` and
`beyond_passkeys_v4_s26_ultra_ipad_presenter.html` files with the images embedded.
Open either file directly in a browser. The HTML and `dist/` files are generated;
make content changes in `slides.md`.

## Publish

Pushing to `main` runs [.github/workflows/pages.yml](.github/workflows/pages.yml),
which builds and deploys both URLs. In the repository's **Settings → Pages →
Build and deployment**, set **Source** to **GitHub Actions** once. The presenter
will then be available at:

- <https://sgzmd.github.io/passkey-talk-notes/index.html>
- <https://sgzmd.github.io/passkey-talk-notes/beyond_passkeys_v4_s26_ultra_ipad_presenter.html>
