import { notFound } from "next/navigation";
import Brand from "../../../components/Brand";
import CopyBox from "../../../components/CopyBox";
import Rich from "../../../components/Rich";
import { allResources, getResource } from "../../lib";

export const dynamicParams = false;

export function generateStaticParams() {
  return allResources().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const r = getResource(slug);
  return r ? { title: r.title, description: r.subtitle } : {};
}

function Section({ s }) {
  if (s.type === "note") return <p className="note"><Rich text={s.text} /></p>;
  return (
    <section>
      {s.title && <h2>{s.title}</h2>}
      {s.type === "tools" || s.type === "links"
        ? s.items.map((it, i) => (
            <a key={i} className="card tool" href={it.url} target="_blank" rel="noopener noreferrer">
              <div><b>{it.name}</b><p><Rich text={it.what} /></p></div>
              {it.price && <em>{it.price}</em>}
            </a>
          ))
        : s.type === "steps"
        ? s.items.map((it, i) => (
            <div key={i}>
              <div className="card step">
                <span className="num">{i + 1}</span>
                <div><b><Rich text={it.title} /></b>{it.text && <p><Rich text={it.text} /></p>}</div>
              </div>
              {it.code && <CopyBox title="Command" text={it.code} mono />}
            </div>
          ))
        : s.items.map((it, i) => <CopyBox key={i} title={it.title} text={it.text} mono={s.type === "code"} />)}
    </section>
  );
}

export default async function ResourcePage({ params }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();
  return (
    <main className="wrap">
      <Brand />
      <p className="kicker">Free resource · keyword {r.keyword}</p>
      <h1>{r.title}</h1>
      {r.subtitle && <p className="sub"><Rich text={r.subtitle} /></p>}
      {r.tags?.length > 0 && <div className="pills">{r.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>}
      {r.sections.map((s, i) => <Section key={i} s={s} />)}
      <div className="cta">
        <h2>Aise hi roz naye AI tricks</h2>
        <a href="https://www.instagram.com/keshav.techai/" target="_blank" rel="noopener noreferrer">Instagram pe follow</a>
        <a href="https://www.youtube.com/channel/UCXYGaxYmIR3dYUjNIVE2QGg" target="_blank" rel="noopener noreferrer">YouTube</a>
        <a href="/resources">Saare resources</a>
      </div>
      <footer>© Keshav Tech Ai · <a href="https://keshavbansal.in">keshavbansal.in</a></footer>
    </main>
  );
}
