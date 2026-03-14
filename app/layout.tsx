import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const techMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tech-mono",
});

export const metadata: Metadata = {
  title: "Omkar Sijan | Cybersecurity Portfolio",
  description: "Cybersecurity Student, Developer, and Security Researcher.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={clsx(
          bebasNeue.variable,
          montserrat.variable,
          techMono.variable,
          "font-montserrat antialiased text-text-light"
        )}
      >
        {children}
      </body>
    </html>
  );
}
