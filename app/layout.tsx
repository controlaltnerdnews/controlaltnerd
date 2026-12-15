import type { Metadata } from "next";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_NAME, SITE_SLOGAN, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — ${SITE_SLOGAN}`, template: `%s | ${SITE_NAME}` },
  description:
    "Portal de cultura pop: filmes, séries, games, quadrinhos, animes, terror, tecnologia e o podcast CTRL+ALT+NERD.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_SLOGAN}`,
    description: "Notícias e entretenimento de cultura pop, sem precisar reiniciar.",
    images: [{ url: "/images/logo.jpg", alt: "Logo CTRL+ALT+NERD" }],
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_SLOGAN, images: ["/images/logo.jpg"] },
  icons: { icon: "/icon.png?v=20261215", apple: "/apple-icon.png?v=20261215" },
  robots: { index: true, follow: true },
  verification: { google: "WWbVqFKFpX5RRzJuIXmkHmyUOmp7CRSj81I_vPe_sbA" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <Header />
        <main className="mx-auto w-full max-w-7xl px-4">{children}</main>
        <Footer />
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  );
}
