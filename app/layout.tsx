import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppNav } from "@/components/app-nav";

export const metadata: Metadata = {
  title: "LI RESET",
  description: "Micro-protocolli di mental recovery per recuperare lucidità in 3-7 minuti."
};

export const viewport: Viewport = {
  themeColor: "#071826",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col">
          <AppNav />
          <main className="flex-1 px-4 pb-28 pt-4 sm:px-6 lg:px-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
