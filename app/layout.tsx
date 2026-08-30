import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sunday Property Tour Brief — August 30, 2026",
  description: "A one-handed route, decision brief, question deck and checklist for Kyle's Sunday property tour.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem('tour-theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}`}
        </Script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
