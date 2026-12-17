import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import RandomButton from "./RandomButton";
import AuthStatus from "./AuthStatus";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TV Explorer",
  description: "Discover TV shows and manage your personal watchlist.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="flex items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-4">
            <span>📺 My TV Explorer</span>
            <RandomButton />
          </div>
          <AuthStatus />
        </header>
        {children}
      </body>
    </html>
  );
}
