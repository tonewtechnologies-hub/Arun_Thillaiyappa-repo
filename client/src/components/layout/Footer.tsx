import { Link } from "wouter";
import { Instagram, Facebook, Twitter, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 pt-16 pb-8 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="font-bold text-xl text-foreground">Thillaiyappa</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Jamakkalams
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Weaving tradition into every thread since 1924. Authentic handcrafted Silk, Woolen, and Cotton Jamakkalams.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Our Products</a>
                </Link>
              </li>
              <li>
                <Link href="/process">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Manufacturing</a>
                </Link>
              </li>
              <li>
                <Link href="/gallery">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Gallery</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-6">Products</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/products">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Silk Jamakkalams</a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Woolen Rugs</a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">Cotton Carpets</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mt-1 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="text-sm text-muted-foreground">
                123 Weaver's Street,<br />
                Bhavani, Erode District,<br />
                Tamil Nadu, India - 638301
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Thillaiyappa Jamakkalams. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
