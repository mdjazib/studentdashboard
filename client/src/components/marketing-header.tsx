import { useLocation } from "wouter";

export function MarketingHeader() {
  const [location, setLocation] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16">
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); setLocation("/"); }}
            data-testid="link-logo"
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              S
            </div>
            <span className="text-xl font-bold text-primary">Sentellect</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); setLocation("/"); }}
              data-testid="link-home"
              className={`font-medium relative pb-1 transition-colors cursor-pointer ${isActive('/') ? 'text-primary font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' : 'text-foreground hover:text-primary'}`}
            >
              Home
            </a>
            <a
              href="/about"
              onClick={(e) => { e.preventDefault(); setLocation("/about"); }}
              data-testid="link-about"
              className={`font-medium relative pb-1 transition-colors cursor-pointer ${isActive('/about') ? 'text-primary font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' : 'text-foreground hover:text-primary'}`}
            >
              About
            </a>
            <a
              href="/features"
              onClick={(e) => { e.preventDefault(); setLocation("/features"); }}
              data-testid="link-features"
              className={`font-medium relative pb-1 transition-colors cursor-pointer ${isActive('/features') ? 'text-primary font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' : 'text-foreground hover:text-primary'}`}
            >
              Features
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              onClick={(e) => { e.preventDefault(); setLocation("/login"); }}
              data-testid="link-login"
              className="px-5 py-2 rounded-full font-medium hover-elevate active-elevate-2 transition-all cursor-pointer"
            >
              Login
            </a>
            <a
              href="/signup"
              onClick={(e) => { e.preventDefault(); setLocation("/signup"); }}
              data-testid="link-signup"
              className="px-5 py-2 rounded-full bg-primary text-primary-foreground font-medium hover-elevate active-elevate-2 transition-all shadow-sm cursor-pointer"
            >
              Sign Up
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
