import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import ThemeScript from "@/app/components/ThemeScript";
import { SpecimenShell } from "@/app/components/SpecimenShell";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zikora Chinedu — Specimen",
  description:
    "Interactive Swiss editorial portfolio of Zikora Chinedu — CS @ UofT & Software Developer @ BorderPass.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${manrope.variable} font-sans antialiased`}>
        <SpecimenShell>{children}</SpecimenShell>
      </body>
    </html>
  );
}
