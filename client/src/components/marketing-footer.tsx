import { useLocation } from "wouter";
import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";

export function MarketingFooter() {
  const [, setLocation] = useLocation();

  return (
    <footer className="bg-gradient-to-b from-primary to-[#0f172a] text-primary-foreground">
      <div className="h-2 bg-gradient-to-r from-[#f59e0b] to-primary" />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-background text-primary flex items-center justify-center font-bold text-xl shadow-md">
                S
              </div>
              <span className="text-2xl font-bold">Sentellect</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed max-w-md">
              Personalizing learning through emotions to improve educational experience for HSSC Mathematics.
            </p>
            <div className="flex gap-4">
              <a href="#" data-testid="social-facebook" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" data-testid="social-twitter" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" data-testid="social-linkedin" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" data-testid="social-email" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-1 after:bg-[#f59e0b] after:rounded">
              Platform
            </h3>
            <ul className="space-y-3">
              <li><a href="/features" onClick={(e) => { e.preventDefault(); setLocation("/features"); }} data-testid="footer-link-features" className="text-primary-foreground/80 hover:text-primary-foreground hover:pl-1 transition-all cursor-pointer">Features</a></li>
              <li><a href="/about" onClick={(e) => { e.preventDefault(); setLocation("/about"); }} data-testid="footer-link-about" className="text-primary-foreground/80 hover:text-primary-foreground hover:pl-1 transition-all cursor-pointer">About Project</a></li>
              <li><a href="#" data-testid="footer-link-demo" className="text-primary-foreground/80 hover:text-primary-foreground hover:pl-1 transition-all cursor-pointer">Demo</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-1 after:bg-[#f59e0b] after:rounded">
              Account
            </h3>
            <ul className="space-y-3">
              <li><a href="/login" onClick={(e) => { e.preventDefault(); setLocation("/login"); }} data-testid="footer-link-login" className="text-primary-foreground/80 hover:text-primary-foreground hover:pl-1 transition-all cursor-pointer">Student Login</a></li>
              <li><a href="/signup" onClick={(e) => { e.preventDefault(); setLocation("/signup"); }} data-testid="footer-link-signup" className="text-primary-foreground/80 hover:text-primary-foreground hover:pl-1 transition-all cursor-pointer">Create Account</a></li>
              <li><a href="#" data-testid="footer-link-help" className="text-primary-foreground/80 hover:text-primary-foreground hover:pl-1 transition-all cursor-pointer">Help Center</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/70 mb-4">
            © 2024 Sentellect. Final Year Project - Educational Technology.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-4 py-1.5 rounded-full bg-primary-foreground/10 text-sm hover-elevate transition-all cursor-pointer">
              PTB HSSC Mathematics
            </span>
            <span className="px-4 py-1.5 rounded-full bg-primary-foreground/10 text-sm hover-elevate transition-all cursor-pointer">
              Emotion-Aware Learning
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
