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
make all
```

The build creates a standalone `index.html` with the images embedded. Open it
directly in a browser. Make content changes in `slides.md`; `index.html` is
generated.

## Publish

Commit the generated `index.html` with your slide edits for branch-based GitHub
Pages publishing. The presenter is available at:

- <https://sgzmd.github.io/passkey-talk-notes/index.html>
