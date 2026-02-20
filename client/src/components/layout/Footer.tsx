import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 border-t-4 border-primary">
      <div className="container-padding grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex flex-col">
            <span className="text-2xl font-bold font-display uppercase tracking-wider">National Oil</span>
            <span className="text-xs font-medium tracking-[0.2em] text-white/60">Energy for Future</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Leading the nation's energy future with sustainable practices, innovative technology, and a commitment to excellence in every operation.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold mb-6 text-primary">Quick Links</h3>
          <ul className="space-y-4">
            {[
              { label: "About Us", href: "/about" },
              { label: "Operations", href: "/operations" },
              { label: "Sustainability", href: "/sustainability" },
              { label: "News & Media", href: "/news" },
              { label: "Careers", href: "/careers" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="h-1 w-1 rounded-full bg-primary group-hover:w-2 transition-all" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold mb-6 text-primary">Our Operations</h3>
          <ul className="space-y-4">
            <li className="text-slate-400">Upstream Exploration</li>
            <li className="text-slate-400">Midstream Transport</li>
            <li className="text-slate-400">Downstream Refining</li>
            <li className="text-slate-400">Chemical Manufacturing</li>
            <li className="text-slate-400">Renewable Energy Projects</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold mb-6 text-primary">Contact Us</h3>
          <ul className="space-y-6">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
              <span className="text-slate-400 text-sm">
                123 Energy Blvd, Suite 100<br />
                Capital City, Nation 5000
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary shrink-0" />
              <span className="text-slate-400 text-sm">+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary shrink-0" />
              <span className="text-slate-400 text-sm">info@nationaloil.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-padding border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-sm">© {new Date().getFullYear()} National Oil Company. All rights reserved.</p>
        <div className="flex gap-6 text-sm text-slate-500">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
