// *word* -> red highlight, `code` -> inline code. Everything else is plain text (React escapes it).
export default function Rich({ text }) {
  const parts = String(text || "").split(/(\*[^*]+\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (/^\*[^*]+\*$/.test(p)) return <mark key={i}>{p.slice(1, -1)}</mark>;
    if (/^`[^`]+`$/.test(p)) return <code key={i}>{p.slice(1, -1)}</code>;
    return <span key={i}>{p}</span>;
  });
}
