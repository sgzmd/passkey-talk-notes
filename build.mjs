import { mkdir, readFile, writeFile } from 'node:fs/promises';
import MarkdownIt from 'markdown-it';

const markdown = new MarkdownIt({ html: false, breaks: false });
const base = import.meta.url;
const read = (path) => readFile(new URL(path, base), 'utf8');
const escapeHtml = (value) => markdown.utils.escapeHtml(value);

function parseSlides(text) {
  const slides = [];
  let slide;
  let block;

  for (const line of text.split(/\r?\n/)) {
    const title = line.match(/^# (.+)$/);
    const image = line.match(/^!\[[^\]]*\]\((assets\/[^)]+\.(?:jpe?g|png|webp))\)$/i);
    const kind = line.match(/^<!-- (p|sub|ex|q|key|warn) -->$/);

    if (title) {
      slide = { title: title[1].trim(), image: null, blocks: [] };
      slides.push(slide);
      block = null;
    } else if (image) {
      if (!slide || slide.image) throw new Error(`Unexpected image: ${line}`);
      slide.image = image[1];
      block = null;
    } else if (kind) {
      if (!slide || !slide.image) throw new Error(`Unexpected note type: ${line}`);
      block = { kind: kind[1], lines: [] };
      slide.blocks.push(block);
    } else if (block) {
      block.lines.push(line);
    } else if (line.trim() && !line.startsWith('<!--')) {
      throw new Error(`Unrecognized slide content: ${line}`);
    }
  }

  if (!slides.length) throw new Error('slides.md contains no slides');
  for (const [index, current] of slides.entries()) {
    if (!current.image || !current.blocks.length) {
      throw new Error(`Slide ${index + 1} needs an image and notes`);
    }
    for (const note of current.blocks) {
      note.text = note.lines.join('\n').trim();
      if (!note.text) throw new Error(`Slide ${index + 1} has an empty note`);
    }
  }
  return slides;
}

const slides = parseSlides(await read('./slides.md'));
const template = await read('./template.html');
const markup = [
  '<template id="slides">',
  ...slides.flatMap((slide) => [
    `  <article data-thumb="${escapeHtml(slide.image)}">`,
    `    <h2>${escapeHtml(slide.title)}</h2>`,
    ...slide.blocks.map((note) =>
      `    <p class="chunk-${note.kind}">${markdown.renderInline(note.text)}</p>`
    ),
    '  </article>',
    ''
  ]),
  '</template>'
].join('\n');

if (!template.includes('<!-- SLIDES -->')) {
  throw new Error('template.html is missing the slide placeholder');
}
let output = template.replace('<!-- SLIDES -->', markup);

for (const slide of slides) {
  const image = await readFile(new URL(slide.image, base));
  const extension = slide.image.split('.').pop().toLowerCase();
  const mime = { jpg: 'jpeg', jpeg: 'jpeg', png: 'png', webp: 'webp' }[extension];
  output = output.replace(
    `data-thumb="${escapeHtml(slide.image)}"`,
    `data-thumb="data:image/${mime};base64,${image.toString('base64')}"`
  );
}

const banner = '<!-- Generated from slides.md by npm run build. Edit slides.md instead. -->\n';
const standalone = banner + output;
const legacy = 'beyond_passkeys_v4_s26_ultra_ipad_presenter.html';
await mkdir(new URL('./dist/', base), { recursive: true });
await Promise.all([
  writeFile(new URL('./index.html', base), standalone),
  writeFile(new URL(`./${legacy}`, base), standalone),
  writeFile(new URL('./dist/index.html', base), standalone),
  writeFile(new URL(`./dist/${legacy}`, base), standalone)
]);
console.log(`Built ${slides.length} slides into index.html and ${legacy}`);
