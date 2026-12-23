// Copy in guides.js and glossary.js is plain text with one bit of markup:
// [link text](/path/). `rich` turns it into HTML, `plain` strips it for
// schema, meta tags and word counts.
const LINK = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const plain = (s) => String(s ?? '').replace(LINK, '$1');

export function rich(s) {
  return esc(s).replace(LINK, (_, text, href) =>
    `<a href="${href}"${href.startsWith('/') ? '' : ' rel="noopener"'}>${text}</a>`);
}

// Links the first mention of each glossary term on a page, in the sentence
// where it is used. Returns a renderer to call on each paragraph in order.
// Never links inside an existing link, and never twice on one page.
export function termLinker(terms) {
  const left = terms.map((t) => ({
    slug: t.slug,
    re: new RegExp(`\\b(${[t.term, ...(t.aliases || [])]
      .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]'))
      .join('|')})(s?)\\b`, 'i'),
  }));
  return (s) => {
    let html = rich(s);
    for (let i = left.length - 1; i >= 0; i -= 1) {
      const parts = html.split(/(<a [^>]*>.*?<\/a>)/);
      const at = parts.findIndex((p, k) => k % 2 === 0 && left[i].re.test(p));
      if (at < 0) continue;
      parts[at] = parts[at].replace(left[i].re, (m) => `<a href="/glossary/${left[i].slug}/">${m}</a>`);
      html = parts.join('');
      left.splice(i, 1);
    }
    return html;
  };
}
