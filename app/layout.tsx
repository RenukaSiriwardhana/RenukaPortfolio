import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Renuka Siriwardhana | AI Engineer",
  description: "Professional portfolio of Renuka Siriwardhana, Applied AI Engineer and Software Developer.",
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