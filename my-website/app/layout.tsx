import type { Metadata } from "next";
import "./globals.css";
import ThemeScript from "@/app/components/ThemeScript";
import { SpecimenShell } from "@/app/components/SpecimenShell";

export const metadata: Metadata = {
  title: "Zikora Chinedu",
  description:
    "Personal website of Zikora Chinedu — CS @ UofT & Software Developer @ BorderPass.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/cmu-sans-serif-500-roman.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/cmu-sans-serif-700-roman.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <ThemeScript />
      </head>
      <body className="font-sans antialiased">
        <SpecimenShell>{children}</SpecimenShell>
      </body>
    </html>
  );
}
