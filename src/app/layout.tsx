import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://chat.lumeebooth.com"),
  title: "Lumee Booth Chat",
  description: "Talk it out with your group. Lumee Booth Chat turns the chat into one plan and gives everyone a ticket with their tasks and their share of the bill.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Lumee Booth Chat", statusBarStyle: "default" },
  openGraph: {
    title: "Lumee Booth Chat",
    description: "Turn the group chat into one plan. No app, no sign-up.",
    siteName: "Lumee Booth Chat",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FBF7EE", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
