import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { ReactNode, useEffect } from "react";

interface LegalLayoutProps {
  title: string;
  updatedAt?: string;
  children: ReactNode;
}

export function LegalLayout({
  title,
  updatedAt = "Décembre 2026",
  children,
}: LegalLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <div className="container mx-auto px-6 max-w-4xl py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à l&apos;accueil
        </Link>

        <header className="mb-12 border-b border-white/10 pb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground font-mono">
            Dernière mise à jour : {updatedAt}
          </p>
        </header>

        <article className="space-y-8 text-muted-foreground leading-relaxed">
          {children}
        </article>
      </div>
    </div>
  );
}
