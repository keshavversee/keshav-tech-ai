"use client";
import { useState } from "react";

export default function CopyBox({ title, text, mono }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {}
  };
  return (
    <div className="copybox">
      <div className="copyhead">
        <b>{title}</b>
        <button onClick={copy}>{done ? "Copied ✓" : "Copy"}</button>
      </div>
      <pre className={mono ? "mono" : ""}>{text}</pre>
    </div>
  );
}
