import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteFooter from "./components/SiteFooter";
import SiteNav from "./components/SiteNav";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/newsreader-latin-opsz-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-newsreader",
});

const description =
  "Eric Cui studies why language models behave the way they do. He is a computer science student at Stanford University, class of 2027.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ericcui.me"),
  title: { default: "Eric Cui", template: "%s, Eric Cui" },
  description,
  icons: { icon: "/E.svg" },
  openGraph: {
    title: "Eric Cui",
    description,
    url: "/",
    siteName: "Eric Cui",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={newsreader.variable}>
      <body>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
