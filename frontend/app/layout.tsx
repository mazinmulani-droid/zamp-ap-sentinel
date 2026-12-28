import type { Metadata } from "next";
import type { ReactNode } from "react";
import BackendStatusBanner from "@/components/BackendStatusBanner";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "AP Sentinel · Autonomous Invoice Processing",
  description: "PDF in, reasoned AP decision out, every stage visible.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Sidebar />
        <main className="min-h-screen md:ml-60">
          <BackendStatusBanner />
          <div className="mx-auto max-w-[1440px] px-4 py-5 md:px-8 md:py-7">{children}</div>
        </main>
      </body>
    </html>
  );
}
