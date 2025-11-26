import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata = {
  title: "Spectrum Wave | Maximalist Podcast Discovery",
  description:
    "Dive into a hyper-visual universe of podcasts curated by genres, moods, and storytelling vibes."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-noise-texture text-white antialiased">{children}</body>
    </html>
  );
}
