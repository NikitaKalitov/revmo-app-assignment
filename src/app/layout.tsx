import type { Metadata } from "next";
import { Lato } from "next/font/google";

import { Header } from "@/components/header/header";
import { NavBar } from "@/components/nav-bar/nav-bar";
import { Footer } from "@/components/footer/footer";

import "./globals.css";

export const metadata: Metadata = {
  title: "Revno app",
  description: "Your assistant in the fight against rheumatic diseases",
};

const lato = Lato({
  weight: ["300", "400"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.className}>
      <body>
        <Header />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
