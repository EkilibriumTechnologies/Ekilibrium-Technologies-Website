import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header({ isConsultingPage = false }: { isConsultingPage?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const homePath = isConsultingPage ? "/" : "";
  const auditHref = `${homePath}#contact`;

  const navigation = [
    { name: "Solutions", href: "#solutions" },
    { name: "Street Rental", href: "#street-rental" },
    { name: "AI Agents", href: "#ai-agents" },
    { name: "Integrations", href: "#integrations" },
    { name: "Case Study", href: "#case-study" },
    { name: "About", href: "#about" },
    { name: "Technology Consulting", href: "/technology-consulting" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <nav className="container px-4 sm:px-6 flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 xl:flex-none">
          <img 
            src="/Meditative_Metallic_Logo_Design.png" 
            alt="Ekilibrium Technologies" 
            className="h-8 sm:h-10 w-auto flex-shrink-0"
          />
          <div className="text-base sm:text-lg md:text-xl font-heading font-bold text-primary truncate">
            Ekilibrium Technologies
          </div>
        </Link>

        <div className="hidden xl:flex items-center gap-5">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href.startsWith("#") ? homePath + item.href : item.href}
              aria-current={isConsultingPage && item.href === "/technology-consulting" ? "page" : undefined}
              className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors whitespace-nowrap"
            >
              {item.name}
            </Link>
          ))}
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-accent">EN</span>
            <span className="text-muted-foreground">|</span>
            <Link href="/es" className="text-foreground/60 hover:text-accent transition-colors">
              ES
            </Link>
          </div>
          <Button asChild className="bg-accent hover:bg-accent/90 text-white">
            <Link href={auditHref}>Book a Rental Tech Audit</Link>
          </Button>
        </div>

        <button
          type="button"
          className="xl:hidden p-2"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="xl:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href.startsWith("#") ? homePath + item.href : item.href}
                aria-current={isConsultingPage && item.href === "/technology-consulting" ? "page" : undefined}
                className="text-base font-medium text-foreground/80 hover:text-accent transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex items-center gap-3 py-2 border-t border-border mt-2">
              <span className="text-sm text-muted-foreground">Language:</span>
              <span className="text-sm font-medium text-accent">EN</span>
              <span className="text-sm text-muted-foreground">|</span>
              <Link 
                href="/es" 
                className="text-sm text-foreground/60 hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                ES
              </Link>
            </div>
            <Button asChild className="bg-accent hover:bg-accent/90 text-white w-full">
              <Link href={auditHref} onClick={() => setMobileMenuOpen(false)}>Book a Rental Tech Audit</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
