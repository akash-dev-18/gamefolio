import type { Metadata } from "next";
import "@fontsource/iosevka/400.css";
import "@fontsource/iosevka/600.css";
import "@fontsource/iosevka/700.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import GameUI from "@/components/GameUI";

export const metadata: Metadata = {
  title: "AKASH.OS — Developer Quest",
  description:
    "An interactive OS-style developer portfolio. Pick a character, explore the desktop, open the terminal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground pt-7 pb-11">
        <SmoothScroll>
          <GameUI>{children}</GameUI>
        </SmoothScroll>
      </body>
    </html>
  );
}
