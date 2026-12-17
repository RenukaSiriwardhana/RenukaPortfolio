import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Renuka Siriwardhana | AI Engineer",
  description: "Professional portfolio of Renuka Siriwardhana, Applied AI Engineer and Software Developer.",
};
export const metadata: Metadata = {
  title: "Renuka Siriwardhana | QA Engineer & SDET",
  description: "Aspiring QA Engineer with expertise in test automation, API testing, and AI/LLM evaluation. Built Playwright, Selenium, and PyTest frameworks, and CI/CD Integration for efficient testing. Passionate about ensuring software quality and reliability.",
}; 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#050a14] text-white">
        {children}
      </body>
    </html>
  );
}