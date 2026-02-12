import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { PlatformClassManager } from "@/components/platform/platform-class-manager";
import type { Viewport } from "next";

export const metadata: Metadata = {
  title: "Deep Personality Assessment",
  description: "Research-grounded personality assessment with resume keys and exportable reports.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <PlatformClassManager />
      </body>
    </html>
  );
}
