import { Link, useLocation } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";
import {
  LayoutDashboard,
  ShoppingBag,
  Cake,
  Package,
  Image as ImageIcon,
  Calendar,
  LogOut,
  Home,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { isAdminAuthed, clearAdminAuth } from "@/pages/admin/login";
import { useEffect } from "react";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Standard Orders", icon: ShoppingBag },
  { href: "/admin/custom-orders", label: "Custom Cakes", icon: Cake },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/pickup-slots", label: "Pickup Slots", icon: Calendar },
  { href: "/admin/loyalty", label: "Loyalty Stamps", icon: Award },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isAdminAuthed()) {
      setLocation("/admin/login");
    }
  }, [location]);

  if (!isAdminAuthed()) return null;

  const handleLogout = () => {
    clearAdminAuth();
    setLocation("/admin/login");
  };

  return (
    <div className="min-h-[100dvh] flex w-full bg-muted/30">
      <aside className="w-64 bg-background border-r border-border flex flex-col fixed inset-y-0 left-0 z-10">
        <div className="h-20 flex items-center justify-center border-b border-border px-6">
          <img src={logoPath} alt="Z-Bakers Admin" className="h-12 w-auto object-contain" />
        </div>

        <nav className="flex-1 py-6 px-4 flex flex-col gap-1 overflow-y-auto">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href || (link.href !== "/admin" && location.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border flex flex-col gap-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full"
          >
            <Home className="h-5 w-5" />
            Back to Website
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-red-500 hover:bg-red-50 transition-colors w-full text-left"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 pl-64 w-full">
        <div className="p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
