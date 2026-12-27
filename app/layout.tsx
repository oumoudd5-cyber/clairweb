import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClairWeb — Votre site web, sans complications",
  description: "ClairWeb crée et accompagne les sites web des petites entreprises du Grand Montréal. Simple, bilingue et pensé pour être trouvé.",
  metadataBase: new URL("https://clairweb.ca"),
  openGraph: {
    title: "ClairWeb — Votre site web, sans complications",
    description: "Un site professionnel et une présence en ligne claire pour votre entreprise.",
    type: "website",
    locale: "fr_CA",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
