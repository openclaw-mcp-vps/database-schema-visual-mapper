import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Database Schema Visual Mapper",
  description: "Generate interactive visual maps of database relationships"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2a5622bf-ac8e-4cd6-9634-65b492bb1161"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
