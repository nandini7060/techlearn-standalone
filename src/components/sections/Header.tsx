import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, User, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-border shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start gap-0 group">
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                TL
              </div>
              TechLearn
            </span>
            <span className="text-[0.65rem] font-medium text-muted-foreground uppercase tracking-widest ml-10 hidden sm:block">
              Learn. Build. Grow.
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-1 cursor-pointer group text-sm font-medium text-foreground hover:text-primary transition-colors">
              Courses
              <ChevronDown className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-transform group-hover:rotate-180" />
            </div>
            <Link href="#paths" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Learning Paths
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <div className="flex items-center gap-1 cursor-pointer group text-sm font-medium text-foreground hover:text-primary transition-colors">
              Resources
              <ChevronDown className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-transform group-hover:rotate-180" />
            </div>
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              data-testid="button-search"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted rounded-full"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/login"
              className="text-sm font-medium text-foreground hover:text-primary px-3 py-2 transition-colors"
              data-testid="link-login"
            >
              Login
            </Link>
            <Button
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              data-testid="button-signup"
            >
              <User className="w-4 h-4 mr-2" />
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          <div className="flex flex-col gap-3 font-medium">
            <div className="py-2 border-b border-border/50 flex justify-between items-center">
              Courses <ChevronDown className="w-4 h-4" />
            </div>
            <Link href="#paths" className="py-2 border-b border-border/50 block">Learning Paths</Link>
            <Link href="#pricing" className="py-2 border-b border-border/50 block">Pricing</Link>
            <Link href="#about" className="py-2 border-b border-border/50 block">About Us</Link>
            <div className="py-2 border-b border-border/50 flex justify-between items-center">
              Resources <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-col gap-3 mt-4">
            <Button variant="outline" className="w-full justify-center">Login</Button>
            <Button className="w-full justify-center bg-foreground text-background">Sign Up</Button>
          </div>
        </div>
      )}
    </header>
  );
}
