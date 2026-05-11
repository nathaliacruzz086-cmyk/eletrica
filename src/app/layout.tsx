import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jornada Elétrica - Domine a Elétrica sem Faculdade',
  description: 'Aprenda com projetos prontos, aulas passo a passo e materiais práticos para evoluir na elétrica de forma simples.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
