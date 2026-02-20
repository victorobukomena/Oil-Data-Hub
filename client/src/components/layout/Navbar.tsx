import { Link, useLocation } from "wouter";
import { Menu, X, Globe, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Operations", href: "/operations" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-padding flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
            <Globe className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-bold font-display uppercase tracking-wider leading-none ${scrolled ? 'text-foreground' : 'text-foreground lg:text-white'}`}>
              National Oil
            </span>
            <span className={`text-xs font-medium tracking-[0.2em] ${scrolled ? 'text-muted-foreground' : 'text-muted-foreground lg:text-white/80'}`}>
              Energy for Future
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <span className={`text-sm font-semibold tracking-wide uppercase transition-colors relative group ${
                location === item.href 
                  ? "text-primary" 
                  : scrolled ? "text-foreground hover:text-primary" : "text-white/90 hover:text-white"
              }`}>
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${location === item.href ? "w-full" : "w-0 group-hover:w-full"}`} />
              </span>
            </Link>
          ))}
          <Button 
            className={`${scrolled ? "bg-primary text-primary-foreground" : "bg-white text-primary hover:bg-white/90"}`}
            size="sm"
          >
            Client Portal
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={scrolled ? "text-foreground" : "text-foreground lg:text-white"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l-primary/20">
              <div className="flex flex-col gap-8 mt-10">
                <div className="flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Menu</h3>
                  <div className="flex flex-col gap-2">
                    {navItems.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <div className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                          location === item.href 
                            ? "bg-primary/10 text-primary border-l-2 border-primary" 
                            : "hover:bg-muted text-foreground"
                        }`}>
                          <span className="font-medium">{item.label}</span>
                          {location === item.href && <ChevronRight className="h-4 w-4" />}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 rounded-xl bg-muted/50 border border-border">
                  <h4 className="font-semibold mb-2">Client Portal</h4>
                  <p className="text-sm text-muted-foreground mb-4">Access your account dashboard and reports.</p>
                  <Button className="w-full">Login</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
