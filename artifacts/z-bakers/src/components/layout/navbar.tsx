import { Link } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";
import { ShoppingBag, Menu } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

export function Navbar() {
  const itemCount = useCart((state) => state.itemCount);
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link href="/menu" className="text-foreground hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium" onClick={() => setIsOpen(false)}>Menu</Link>
      <Link href="/front-menu" className="text-foreground hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium" onClick={() => setIsOpen(false)}>Full Menu</Link>
      <Link href="/custom-cake" className="text-foreground hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium" onClick={() => setIsOpen(false)}>Custom Cakes</Link>
      <Link href="/gallery" className="text-foreground hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium" onClick={() => setIsOpen(false)}>Gallery</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4 lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] flex flex-col gap-6 pt-16">
              <NavLinks />
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden lg:flex items-center gap-8 flex-1">
          <NavLinks />
        </div>

        <Link href="/" className="flex items-center justify-center flex-1 lg:flex-none">
          <img src={logoPath} alt="Z-Bakers Logo" className="h-16 w-auto object-contain" />
        </Link>

        <div className="flex items-center justify-end flex-1 gap-4">
          <Link href="/cart" className="relative group p-2">
            <ShoppingBag className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center transform translate-x-1 -translate-y-1">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
