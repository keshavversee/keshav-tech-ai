export const metadata = {
  title: "Privacy policy · Keshav Tech Ai",
  description: "Privacy policy for the Keshav Tech Ai YouTube publishing tool.",
};

export default function Privacy() {
  return (
    <main className="wrap">
      <h1>Privacy policy</h1>
      <p className="sub">Keshav Tech Ai YouTube publishing tool. Last updated: 23 December 2026.</p>
      <section>
        <h2>What this tool is</h2>
        <p>A private tool used by the owner of the Keshav Tech Ai channel to upload and schedule videos on that same YouTube channel. It is not offered to the public.</p>
      </section>
      <section>
        <h2>What it can access</h2>
        <p>With the channel owner&apos;s permission through Google sign-in, it uses YouTube API Services to upload videos (youtube.upload) and to read the channel&apos;s own details, video status and statistics (youtube.readonly).</p>
      </section>
      <section>
        <h2>How data is stored and used</h2>
        <p>The Google sign-in token is stored only on the channel owner&apos;s computer. The data read from YouTube is used only to manage the channel. It is not sold and not shared with third parties.</p>
      </section>
      <section>
        <h2>Removing access</h2>
        <p>Access can be removed at any time at <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.</p>
      </section>
      <section>
        <h2>Google and YouTube terms</h2>
        <p>Use of YouTube API Services is subject to the <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a> and the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Instagram: <a href="https://instagram.com/keshav.techai">@keshav.techai</a></p>
      </section>
    </main>
  );
}
