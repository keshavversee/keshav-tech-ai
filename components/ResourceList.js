"use client";
import { useState } from "react";

export default function ResourceList({ items }) {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const shown = items.filter((r) => !s || `${r.keyword} ${r.title} ${r.subtitle || ""}`.toLowerCase().includes(s));
  return (
    <div className="list">
      <input className="search" placeholder="Keyword likho, jaise EDITOR" value={q} onChange={(e) => setQ(e.target.value)} />
      {shown.map((r) => (
        <a key={r.slug} className="card" href={`/r/${r.slug}`}>
          <span className="kw">{r.keyword}</span>
          <div><b>{r.title}</b></div>
          {r.subtitle && <p style={{ margin: "4px 0 0", color: "var(--muted)" }}>{r.subtitle}</p>}
        </a>
      ))}
      {shown.length === 0 && <p>Kuch nahi mila. Keyword dobara check karo.</p>}
    </div>
  );
}
