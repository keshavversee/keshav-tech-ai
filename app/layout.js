import "./globals.css";
import { Archivo_Black, Inter } from "next/font/google";

const display = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://keshav-tech-ai.vercel.app"),
  title: { default: "Keshav Tech Ai · Free resources", template: "%s · Keshav Tech Ai" },
  description: "AI tools aur tech tricks, Hinglish mein. Har reel ka free resource yahan.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
