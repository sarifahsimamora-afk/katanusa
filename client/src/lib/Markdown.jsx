import React from 'react';

// Renderer markdown ringan (judul, daftar, tebal, miring). Teks dirender sebagai node React,
// bukan HTML mentah, sehingga aman dari XSS.
function inline(text, keyPrefix) {
  const parts = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) parts.push(<strong key={`${keyPrefix}-${i++}`} className="font-semibold text-charcoal">{tok.slice(2, -2)}</strong>);
    else parts.push(<em key={`${keyPrefix}-${i++}`}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function Markdown({ text = '' }) {
  const lines = String(text).split('\n');
  const blocks = [];
  let list = null;

  const flush = () => {
    if (list) { blocks.push(list); list = null; }
  };

  lines.forEach((raw, idx) => {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); return; }

    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      flush();
      const level = h[1].length;
      const cls = level === 2 ? 'text-2xl mt-8 mb-3' : level === 3 ? 'text-xl mt-7 mb-2' : 'text-base mt-5 mb-2 text-primary-light';
      blocks.push(<h4 key={idx} className={`font-bold text-primary ${cls}`}>{inline(h[2], idx)}</h4>);
      return;
    }

    const ol = line.match(/^\s*(\d+)\.\s+(.*)$/);
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    if (ol || ul) {
      const ordered = !!ol;
      const indent = (line.match(/^\s*/)[0] || '').length;
      if (!list || list.ordered !== ordered || list.indent !== indent) {
        flush();
        list = { ordered, indent, items: [] };
        list.key = idx;
        // render sebagai objek sementara; diubah menjadi elemen saat flush
        list = Object.assign(
          { ordered, indent, items: [], key: idx },
          {}
        );
      }
      list.items.push(inline((ol || ul)[ol ? 2 : 1], idx));
      return;
    }

    flush();
    blocks.push(<p key={idx} className="text-[15px] leading-relaxed text-charcoal-muted mb-3">{inline(line.trim(), idx)}</p>);
  });
  flush();

  return (
    <div>
      {blocks.map((b, i) => {
        if (React.isValidElement(b)) return b;
        const Tag = b.ordered ? 'ol' : 'ul';
        return (
          <Tag key={`l${b.key}-${i}`} className={`${b.ordered ? 'list-decimal' : 'list-disc'} pl-6 space-y-1.5 mb-3 text-[15px] leading-relaxed text-charcoal-muted marker:text-accent`}>
            {b.items.map((it, j) => <li key={j}>{it}</li>)}
          </Tag>
        );
      })}
    </div>
  );
}
