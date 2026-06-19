import { useGetFeaturedProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";
const heroImg = "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1600&q=80";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, Gift, BadgeCheck } from "lucide-react";
import { LoyaltyCardChecker } from "@/components/loyalty-card";

export default function Home() {
  const { data: featuredProducts, isLoading } = useGetFeaturedProducts();

  return (
    <div className="flex flex-col w-full">

      {/* ── Hero Section ── */}
      <section className="relative h-[92vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">

        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Artisan bakery display"
            className="w-full h-full object-cover brightness-[0.55]"
          />
        </div>

        {/* Giant watermark "Z-Bakers" — behind content */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <span
            className="font-serif text-white/[0.06] leading-none tracking-tighter whitespace-nowrap"
            style={{ fontSize: "clamp(100px, 22vw, 320px)", fontWeight: 900 }}
          >
            Z-Bakers
          </span>
        </div>

        {/* Subtle vignette + bottom fade */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/20 via-transparent to-black/50 pointer-events-none" />

        {/* ── Hero content ── */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center gap-6">

          {/* Logo badge */}
          <img
            src={logoPath}
            alt="Z-Bakers"
            className="h-20 w-auto drop-shadow-2xl mb-2"
          />

          {/* Thin subtitle */}
          <p className="text-[11px] tracking-[0.55em] uppercase text-white/60 font-semibold">
            Est. · Artisan Bakery · Kanpur
          </p>

          {/* Huge brand name */}
          <h1
            className="font-serif text-white leading-none tracking-tight drop-shadow-2xl"
            style={{ fontSize: "clamp(60px, 12vw, 160px)", letterSpacing: "-0.02em" }}
          >
            Z‑Bakers
          </h1>

          {/* Ornament divider */}
          <div className="flex items-center gap-3 w-full max-w-sm">
            <span className="flex-1 h-px bg-[#b8860b]/60" />
            <span className="text-[#b8860b] text-lg">✦</span>
            <span className="flex-1 h-px bg-[#b8860b]/60" />
          </div>

          {/* Tagline */}
          <p className="text-lg md:text-2xl text-white/85 max-w-xl font-medium italic">
            Handcrafted with love, baked fresh every morning.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
            <Button
              asChild
              size="lg"
              className="bg-[#b8860b] hover:bg-[#a07800] text-white text-base px-9 py-6 rounded-full border-none shadow-xl font-semibold tracking-wide"
            >
              <Link href="/menu">Explore Our Menu</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-white/40 text-base px-9 py-6 rounded-full backdrop-blur-sm font-semibold tracking-wide"
            >
              <Link href="/custom-cake">Design a Custom Cake</Link>
            </Button>
          </div>
        </div>

        {/* Bottom scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-50">
          <span className="text-white text-[10px] tracking-[0.35em] uppercase">Scroll</span>
          <span className="text-white text-lg animate-bounce">↓</span>
        </div>
      </section>

      {/* ── Brand strip ── */}
      <div className="bg-[#3b1f0f] text-white py-5 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-[marquee_18s_linear_infinite]">
          {[...Array(3)].map((_, idx) => (
            <span key={idx} className="flex items-center gap-12 shrink-0">
              {["Small-Batch Baking", "Handcrafted Daily", "Jajmau, Kanpur", "Custom Celebration Cakes", "Fresh Every Morning", "Made with Love"].map(t => (
                <span key={t} className="flex items-center gap-4 text-xs tracking-[0.35em] uppercase text-white/70 font-medium">
                  <span className="text-[#b8860b]">✦</span>
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Featured Products ── */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.45em] uppercase text-[#b8860b] font-bold mb-3">Our Signatures</p>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Baked This Morning</h2>
            <div className="flex items-center justify-center gap-3 mt-4 mb-5">
              <span className="block w-16 h-px bg-[#b8860b]/40" />
              <span className="text-[#b8860b]">✦</span>
              <span className="block w-16 h-px bg-[#b8860b]/40" />
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most beloved creations, baked fresh daily using traditional methods and the finest ingredients.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts?.slice(0, 3).map(product => (
                <Link key={product.id} href={`/menu/${product.id}`}>
                  <Card className="group cursor-pointer overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-background h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={product.imageUrl || "https://images.unsplash.com/photo-1550617931-e17a7b70dce2"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {product.featured && (
                        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm p-2 rounded-full shadow-sm">
                          <Star className="w-4 h-4 text-secondary fill-secondary" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-serif text-xl font-bold text-foreground">{product.name}</h3>
                        <span className="font-semibold text-primary">Rs.{Number(product.price).toFixed(0)}</span>
                      </div>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
                        {product.description}
                      </p>
                      <div className="flex items-center text-secondary font-medium text-sm mt-auto group-hover:underline underline-offset-4">
                        View Details <ArrowRight className="ml-1 w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8">
              <Link href="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Loyalty Rewards ── */}
      <section className="py-24 bg-[#fdf8f0]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.45em] uppercase text-[#b8860b] font-bold mb-3">
              Loyalty Programme
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-[#3b1f0f] mb-4">
              Your Rewards Card
            </h2>
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="block w-16 h-px bg-[#b8860b]/40" />
              <span className="text-[#b8860b]">✦</span>
              <span className="block w-16 h-px bg-[#b8860b]/40" />
            </div>
            <p className="text-[#5c3d2e]/65 max-w-xl mx-auto text-sm md:text-base">
              Every order earns you a stamp. Fill your card with <strong>10 stamps</strong> and
              get a <strong>free item</strong> of your choice — our way of saying thank you.
            </p>
          </div>

          {/* How it works */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <BadgeCheck className="w-6 h-6 text-[#b8860b]" />,
                title: "Place an order",
                desc: "Shop in store or order online — every purchase counts.",
              },
              {
                icon: <Gift className="w-6 h-6 text-[#b8860b]" />,
                title: "Earn a stamp",
                desc: "Our team adds a stamp to your card for each order.",
              },
              {
                icon: <Star className="w-6 h-6 text-[#b8860b]" />,
                title: "Get a free item",
                desc: "10 stamps = 1 free item of your choice. No expiry.",
              },
            ].map(step => (
              <div
                key={step.title}
                className="flex flex-col items-center text-center p-6 rounded-2xl border border-[#5c3d2e]/10 bg-white shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-[#b8860b]/10 flex items-center justify-center mb-4">
                  {step.icon}
                </div>
                <p className="font-serif text-lg text-[#3b1f0f] font-bold mb-2">{step.title}</p>
                <p className="text-sm text-[#5c3d2e]/65 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Interactive checker */}
          <LoyaltyCardChecker />
        </div>
      </section>

      {/* ── Custom Cake CTA ── */}
      <section className="relative py-28 bg-[#3b1f0f] text-white overflow-hidden">
        {/* Watermark in CTA too */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <span
            className="font-serif text-white/[0.04] leading-none tracking-tighter whitespace-nowrap"
            style={{ fontSize: "clamp(80px, 16vw, 240px)", fontWeight: 900 }}
          >
            Z-Bakers
          </span>
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-3xl">
          <p className="text-[10px] tracking-[0.45em] uppercase text-[#b8860b] font-bold mb-4">
            Signature Service
          </p>
          <h2 className="text-4xl md:text-6xl font-serif mb-6 text-[#f5e6c8]">
            Dreaming of something&nbsp;special?
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="block w-16 h-px bg-[#b8860b]/50" />
            <span className="text-[#b8860b]">✦</span>
            <span className="block w-16 h-px bg-[#b8860b]/50" />
          </div>
          <p className="text-lg text-white/70 mb-10 leading-relaxed">
            From elegant wedding tiers to whimsical birthday creations, our master bakers bring your vision to life. Design your perfect cake with our 5-step custom order wizard.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-[#b8860b] hover:bg-[#a07800] text-white text-lg px-10 py-6 rounded-full border-none shadow-lg font-semibold"
          >
            <Link href="/custom-cake">Start Designing →</Link>
          </Button>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
