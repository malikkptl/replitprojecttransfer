import { Link } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";

const SITE_URL = "https://7ca5b4ec-c97b-4639-9e6a-d43997f49430-00-1709obpskbdt7.pike.replit.dev";
const QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(SITE_URL)}&color=3b1f0f&bgcolor=ffffff`;

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 text-center md:text-left">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-6 md:col-span-1">
            <img src={logoPath} alt="Z-Bakers" className="h-24 w-auto brightness-0 invert" />
            <p className="text-sm opacity-80 leading-relaxed max-w-xs">
              Handcrafted artisan pastries and custom cakes baked fresh daily with love and the finest ingredients.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-secondary">Explore</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <Link href="/menu" className="hover:text-secondary transition-colors">Our Menu</Link>
              <Link href="/front-menu" className="hover:text-secondary transition-colors">Full Menu</Link>
              <Link href="/custom-cake" className="hover:text-secondary transition-colors">Custom Cakes</Link>
              <Link href="/gallery" className="hover:text-secondary transition-colors">Inspiration Gallery</Link>
            </div>
          </div>

          {/* Visit */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-secondary">Visit Us</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <p>167-D H Mustaq Solanki Street,</p>
              <p>Defence Colony, Galla Godown,</p>
              <p>Near UCO Bank, Jajmau,</p>
              <p>Kanpur, UP 208010</p>
              <a
                href="https://maps.app.goo.gl/aLCCP8gubYj4rycK8"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 hover:text-secondary transition-colors font-medium underline underline-offset-2"
              >
                View on Google Maps
              </a>
              <p className="mt-2">Mon–Sat: 9am – 8pm</p>
              <p>Sun: 9am – 4pm</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-secondary">Contact</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <a href="tel:07860070444" className="hover:text-secondary transition-colors">
                07860070444
              </a>
              <a href="mailto:malikkptl@gmail.com" className="hover:text-secondary transition-colors">
                malikkptl@gmail.com
              </a>
              <a
                href="https://wa.me/917860070444"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 hover:text-secondary transition-colors font-medium"
              >
                Message on WhatsApp
              </a>
              <div className="pt-3 flex flex-col gap-2">
                <p className="text-xs uppercase tracking-wider opacity-60 font-semibold">Order Online</p>
                <a
                  href="https://www.zomato.com/kanpur/z-bakers-jajmau/order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors font-medium flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                  Order on Zomato
                </a>
                <a
                  href="https://www.swiggy.com/city/kanpur/z-bakers-defence-colony-jajmau-rest385504"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors font-medium flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                  Order on Swiggy
                </a>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="font-serif text-xl text-secondary">Scan to Visit</h4>
            <p className="text-xs opacity-70 max-w-[140px] text-center md:text-left">
              Point your phone camera at this QR code to open our website.
            </p>
            <div className="p-2 bg-white rounded-xl shadow-lg mt-1">
              <img
                src={QR_URL}
                alt="QR Code — scan to visit Z-Bakers website"
                width={120}
                height={120}
                className="rounded-lg"
              />
            </div>
            <p className="text-[10px] opacity-50 text-center">zbakers.replit.dev</p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-16 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Z-Bakers. All rights reserved. · Jajmau, Kanpur</p>
          <Link href="/admin/login" className="mt-2 inline-block hover:text-secondary">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
