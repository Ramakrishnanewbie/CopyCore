import type { Metadata } from "next";
import {Geist,Geist_Mono} from "next/font/google";
import ClientWrapper from "@/components/Clientwrapper";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CopyCore",
  description: "AI-powered video content creation platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans bg-white text-black`}
      >
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}