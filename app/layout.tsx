import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import VLibras from "./VLibras";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jogo das Palavras",
  description: "Jogo de alfabetização inclusiva",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        
        {/* O Jogo */}
        {children}

        {/* O VLibras sendo carregado por trás dos panos */}
        <VLibras />

      </body>
    </html>
  );
}