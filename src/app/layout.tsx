import type { Metadata } from "next";
import { Albert_Sans, Anybody } from "next/font/google";
import { getSite } from "@/lib/content";
import "./globals.css";

const albert = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert",
});

const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anybody",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    title: `${site.name}, ${site.role}`,
    description: site.intro,
    icons: { icon: "/assets/favicon-logo.webp" },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${albert.variable} ${anybody.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
