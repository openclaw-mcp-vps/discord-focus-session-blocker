import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FocusBlock — Block Discord During Deep Work",
  description: "Browser extension that blocks Discord and gaming servers during Pomodoro sessions with team accountability for remote developers and content creators.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5031859f-ce6d-46ee-909c-14d083ee9bb9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
