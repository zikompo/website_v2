import type { Metadata } from "next";
import { Manrope, Fira_Code } from "next/font/google";
import "./globals.css";
import ThemeScript from "@/app/components/ThemeScript";
import { SiteShell } from "@/app/components/SiteShell";
import { getAllArticles } from "@/lib/mdx";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Zikora Chinedu",
  description:
    "Software developer & University of Toronto student. Projects, experience, writing, and reading.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const articles = await getAllArticles();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${manrope.variable} ${firaCode.variable} font-sans antialiased`}
      >
        <SiteShell articles={articles}>{children}</SiteShell>
      </body>
    </html>
  );
}
