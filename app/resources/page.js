import Brand from "../../components/Brand";
import ResourceList from "../../components/ResourceList";
import { allResources } from "../lib";

export const metadata = { title: "Saare free resources" };

export default function Resources() {
  const items = allResources().map(({ slug, keyword, title, subtitle, date }) => ({ slug, keyword, title, subtitle, date }));
  return (
    <main className="wrap">
      <Brand />
      <p className="kicker">Har reel ka free resource</p>
      <h1>Saare resources</h1>
      <p className="sub">Reel mein jo keyword bola tha, wo neeche search karo.</p>
      <ResourceList items={items} />
      <footer>© Keshav Tech Ai · <a href="https://keshavbansal.in">keshavbansal.in</a></footer>
    </main>
  );
}
