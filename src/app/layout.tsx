import type { Metadata } from "next";
import { Baloo_2, Nunito, Space_Mono } from "next/font/google";

import { InstallPrompt } from "@/components/system/install-prompt";
import { ServiceWorkerRegister } from "@/components/system/sw-register";
import "./globals.css";

const displayFont = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
});

const bodyFont = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
});

const monoFont = Space_Mono({
  variable: "--font-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "BasaAI",
    template: "%s | BasaAI",
  },
  description:
    "Child-first literacy platform foundation built with Next.js, FastAPI, MongoDB, and an installable PWA shell.",
  manifest: "/manifest.webmanifest",
  applicationName: "BasaAI",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "BasaAI",
  },
  icons: {
    icon: "/icons/icon-192.svg",
    apple: "/icons/icon-192.svg",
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
        className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} bg-background text-foreground font-sans antialiased`}
      >
        {children}
        <InstallPrompt />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
