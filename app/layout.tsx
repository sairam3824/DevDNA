import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevDNA - What's Your Developer DNA?",
  description: "AI-powered analysis of your GitHub identity. Visualize your skills as an interactive 3D DNA helix with AI readiness score and developer archetype.",
  openGraph: {
    title: "DevDNA - What's Your Developer DNA?",
    description: "AI-powered GitHub profile analyzer with stunning 3D visualization",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevDNA - What's Your Developer DNA?",
    description: "AI-powered GitHub profile analyzer with stunning 3D visualization",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
