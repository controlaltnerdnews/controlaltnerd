import type { Metadata } from "next";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { INSTAGRAM_URL, SITE_DESCRIPTION, SITE_NAME, SITE_SLOGAN, SITE_URL, SPOTIFY_SHOW_URL, YOUTUBE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: `${SITE_NAME} — ${SITE_SLOGAN}`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_SLOGAN}`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/images/logo.jpg", alt: "Logo CTRL+ALT+NERD" }],
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION, images: ["/images/logo.jpg"] },
  icons: {
    icon: [
      { url: "/icon.png?v=20261216", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=20261216", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png?v=20261216", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  // max-image-preview:large é requisito do Google Discover para mostrar
  // a capa grande da matéria no feed (Ultron, 2026-12-29).
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  verification: { google: ["WWbVqFKFpX5RRzJuIXmkHmyUOmp7CRSj81I_vPe_sbA", "FOEa_MJROo1vABzPmkaIx8I8YdVk0mWsV0SRIwDJFhU"] },
};

// Dados estruturados para buscadores e visões gerais de IA: quem é o
// Ctrl+Alt+NERD (Organization), qual é o site oficial (WebSite) e onde
// estão os perfis oficiais do projeto (sameAs).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["Ctrl+Alt+Nerd", "Control Alt Nerd"],
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.jpg`,
      slogan: SITE_SLOGAN,
      description: SITE_DESCRIPTION,
      founder: [
        { "@type": "Person", name: "Bruno" },
        { "@type": "Person", name: "Dani" },
        { "@type": "Person", name: "Lufe" },
      ],
      sameAs: [INSTAGRAM_URL, SPOTIFY_SHOW_URL, YOUTUBE_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ["Ctrl+Alt+Nerd", "Control Alt Nerd"],
      url: SITE_URL,
      slogan: SITE_SLOGAN,
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/busca?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased"><a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:font-black">Pular para o conteúdo</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="conteudo" className="mx-auto w-full max-w-7xl px-4">{children}</main>
        <Footer />
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  );
}
