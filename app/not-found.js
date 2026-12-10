import Brand from "../components/Brand";

export default function NotFound() {
  return (
    <main className="wrap">
      <Brand />
      <p className="kicker">404</p>
      <h1>Ye page nahi mila</h1>
      <p className="sub">Link purana ho sakta hai. <a href="/resources">Saare resources yahan dekho</a>.</p>
    </main>
  );
}
