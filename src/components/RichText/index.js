/**
 * Renders the plain-text format used by the long-form treatment fields
 * (Sanity `text` fields and src/data/dermalFillersContent.js):
 *   - a blank line starts a new paragraph
 *   - lines starting with "- " become a bullet list
 *   - lines starting with "1. ", "2. " … become a numbered list
 *   - a line starting with "## " becomes a sub-heading inside the section
 *   - a line starting with "> " becomes a highlighted quote
 * Line breaks inside a paragraph are kept as spaces.
 */
export function parseRichText(text = '') {
  const blocks = [];
  let para = [];
  let list = null;   // bullet list being collected
  let olist = null;  // numbered list being collected: { start, items }

  const flushPara = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push({ type: 'ul', items: list });
    if (olist) blocks.push({ type: 'ol', start: olist.start, items: olist.items });
    list = null;
    olist = null;
  };

  for (const raw of String(text).replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim();
    if (!line) { flushPara(); flushList(); continue; }
    if (/^[-•]\s+/.test(line)) {
      flushPara();
      if (olist) flushList();
      (list ||= []).push(line.replace(/^[-•]\s+/, ''));
      continue;
    }
    const numbered = line.match(/^(\d{1,2})[.)]\s+(.*)$/);
    if (numbered) {
      flushPara();
      if (list) flushList();
      (olist ||= { start: Number(numbered[1]), items: [] }).items.push(numbered[2]);
      continue;
    }
    if (line.startsWith('## ')) { flushPara(); flushList(); blocks.push({ type: 'h', text: line.slice(3).trim() }); continue; }
    if (line.startsWith('> ')) { flushPara(); flushList(); blocks.push({ type: 'quote', text: line.slice(2) }); continue; }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return blocks;
}

export default function RichText({ text, className = 'rt', leadClassName }) {
  if (!text) return null;
  const blocks = parseRichText(text);
  return (
    <div className={className}>
      {blocks.map((b, i) => {
        if (b.type === 'ul') {
          return (
            <ul key={i} className="rt__list">
              {b.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          );
        }
        if (b.type === 'ol') {
          return (
            <ol key={i} className="rt__olist" start={b.start}>
              {b.items.map((item, j) => <li key={j}>{item}</li>)}
            </ol>
          );
        }
        if (b.type === 'h') {
          return <h3 key={i} className="rt__subhead">{b.text}</h3>;
        }
        if (b.type === 'quote') {
          return <blockquote key={i} className="rt__quote">{b.text}</blockquote>;
        }
        const lead = i === 0 && leadClassName;
        return <p key={i} className={lead ? leadClassName : undefined}>{b.text}</p>;
      })}
    </div>
  );
}
