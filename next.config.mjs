/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // the bare domain goes to the main personal site; freebie pages live under /r/<slug>
    return [{ source: "/", destination: "https://keshavbansal.in", permanent: false }];
  },
};
export default nextConfig;
