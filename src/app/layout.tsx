import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/600.css";

import "./globals.css";
import "./polish.css";
import "./system.css";
import "./extras.css";
import "./landing.css";
import "./flow.css";
import "./how.css";

const title = "Lumee Huddle | AI Event Planning & Group Chat";

const description =
  "Plan events together with Lumee Huddle. Turn group conversations into organized events with AI-powered planning, venue discovery, group voting, budget management and personalized event tickets.";

export const metadata: Metadata = {
  metadataBase: new URL("https://huddle.lumeebooth.com"),

  applicationName: "Lumee Huddle",

  title: title,

  description: description,

  keywords: [
    "AI event planning",
    "group event planner",
    "event planning app",
    "AI group chat",
    "collaborative event planning",
    "corporate event planning",
    "party planning",
    "Lumee Booth",
    "Lumee Huddle",
  ],

  authors: [{ name: "Lumee Booth" }],

  creator: "Lumee Booth",

  publisher: "Lumee Booth",

  manifest: "/manifest.webmanifest",

  appleWebApp: {
    capable: true,
    title: "Lumee Huddle",
    statusBarStyle: "default",
  },

  openGraph: {
    title: title,
    description: description,
    siteName: "Lumee Huddle",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#EB5EA0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}
