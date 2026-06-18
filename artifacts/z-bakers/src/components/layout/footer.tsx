import { Link } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-6">
            <img src={logoPath} alt="Z-Bakers" className="h-24 w-auto brightness-0 invert" />
            <p className="text-sm opacity-80 leading-relaxed max-w-xs">
              Handcrafted artisan pastries and custom cakes baked fresh daily with love and the finest ingredients.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-xl mb-6 text-secondary">Explore</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <Link href="/menu" className="hover:text-secondary transition-colors">Our Menu</Link>
              <Link href="/custom-cake" className="hover:text-secondary transition-colors">Custom Cakes</Link>
              <Link href="/gallery" className="hover:text-secondary transition-colors">Inspiration Gallery</Link>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-secondary">Visit Us</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <p>123 Bakery Lane</p>
              <p>Sweet Town, ST 12345</p>
              <p className="mt-2">Mon-Fri: 7am - 7pm</p>
              <p>Sat-Sun: 8am - 6pm</p>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-secondary">Contact</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <a href="tel:+917011557448" className="hover:text-secondary transition-colors">+91 70115 57448</a>
              <a href="mailto:hello@zbakers.com" className="hover:text-secondary transition-colors">hello@zbakers.com</a>
              <a href="https://wa.me/917011557448" target="_blank" rel="noopener noreferrer" className="mt-2 hover:text-secondary transition-colors font-medium">Message on WhatsApp</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-16 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Z-Bakers. All rights reserved.</p>
          <Link href="/admin" className="mt-2 inline-block hover:text-secondary">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}
