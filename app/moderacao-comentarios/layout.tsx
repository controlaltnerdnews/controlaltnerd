import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moderação de comentários",
  alternates: { canonical: "/moderacao-comentarios" },
  robots: { index: false, follow: false },
};

export default function ModeracaoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
