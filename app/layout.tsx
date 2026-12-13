import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Furla Intelligence Hub",
  description: "Operação de conteúdo, programa de ligações e oportunidades.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
