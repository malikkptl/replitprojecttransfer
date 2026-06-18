import { useListProducts, useListCategories } from "@workspace/api-client-react";
import { Link } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";
import { useCart } from "@/hooks/use-cart";
import { ShoppingBag, MapPin, Phone, Printer } from "lucide-react";

const HERO_URL = "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1600&q=85";

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  cakes:    "Celebration cakes and everyday indulgences — each layered by hand, frosted with care.",
  pastries: "Buttery, laminated classics baked in small batches each morning until sold out.",
  cookies:  "Handcrafted with browned butter and the finest chocolate, one batch at a time.",
  breads:   "Slow-fermented loaves with blistered crusts and open, chewy crumbs.",
};

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 my-1">
      <span className="block h-px flex-1 bg-[#5c3d2e]/20" />
      <span className="text-[#b8860b] text-lg">✦</span>
      <span className="block h-px flex-1 bg-[#5c3d2e]/20" />
    </div>
  );
}

function DiamondDivider() {
  return (
    <div className="flex items-center justify-center gap-2 my-10">
      <span className="block h-px w-24 bg-[#5c3d2e]/20" />
      <span className="text-[#b8860b] text-xs">◆</span>
      <span className="block h-px w-8 bg-[#5c3d2e]/20" />
      <span className="text-[#b8860b] text-xs">◆</span>
      <span className="block h-px w-8 bg-[#5c3d2e]/20" />
      <span className="text-[#b8860b] text-xs">◆</span>
      <span className="block h-px w-24 bg-[#5c3d2e]/20" />
    </div>
  );
}

export default function FrontMenu() {
  const { data: categories, isLoading: catsLoading } = useListCategories();
  const { data: allProducts, isLoading: prodsLoading } = useListProducts();
  const { addItem, items } = useCart();

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);
  const isLoading = catsLoading || prodsLoading;

  const productsByCategory = (categories ?? []).reduce<Record<number, typeof allProducts>>(
    (acc, cat) => {
      acc[cat.id] = (allProducts ?? []).filter(p => p.categoryId === cat.id && p.inStock);
      return acc;
    },
    {}
  );

  return (
    <div className="min-h-screen bg-[#fdf8f0] print:bg-white">

      {/* ── Print / Order bar ── */}
      <div className="print:hidden bg-[#3b1f0f]/95 text-white px-6 py-3 flex items-center justify-between">
        <p className="text-xs tracking-widest uppercase opacity-60">
          Z-Bakers &nbsp;·&nbsp; Artisan Bakery, Kanpur
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 text-xs opacity-70 hover:opacity-100 transition-opacity"
            data-testid="button-print-menu"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Menu
          </button>
          <Link
            href="/cart"
            className="relative flex items-center gap-2 bg-[#b8860b] hover:bg-[#a07800] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
            data-testid="link-cart-from-menu"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* ── Hero ── */}
      <div className="relative h-[55vh] min-h-[360px] max-h-[560px] overflow-hidden">
        <img
          src={HERO_URL}
          alt="Z-Bakers artisan baked goods"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay — dark at top, fades to cream at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a00]/55 via-[#1a0a00]/25 to-[#fdf8f0]" />

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pb-8">
          <img src={logoPath} alt="Z-Bakers" className="h-16 md:h-20 w-auto mb-4 drop-shadow-xl" />
          <p className="text-[10px] md:text-xs tracking-[0.45em] uppercase text-[#f5e6c8]/80 font-semibold mb-3">
            Est. · Small-Batch · Baked Daily
          </p>
          <h1 className="text-5xl md:text-7xl font-serif text-white drop-shadow-xl leading-none tracking-tight">
            Our Menu
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#f5e6c8]/75 max-w-sm">
            Handcrafted each morning in our Jajmau, Kanpur kitchen
          </p>
        </div>
      </div>

      {/* ── Menu body ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-24">

        {/* Preamble */}
        <div className="text-center mt-10 mb-2">
          <Ornament />
          <p className="mt-6 text-sm md:text-base text-[#5c3d2e]/65 max-w-xl mx-auto italic leading-relaxed">
            All items are baked fresh every morning in small batches. Availability may vary.
            Custom cakes require 48 hours notice — please enquire at the counter or via WhatsApp.
          </p>
        </div>

        {/* Dietary key */}
        <div className="flex flex-wrap justify-center gap-3 mt-6 mb-2">
          {[
            { label: "GF — Gluten Free", color: "bg-amber-50 text-amber-800 border-amber-200" },
            { label: "VG — Vegan",       color: "bg-green-50 text-green-800 border-green-200" },
            { label: "NF — Nut Free",    color: "bg-sky-50   text-sky-800   border-sky-200"   },
          ].map(d => (
            <span key={d.label}
              className={`text-[10px] font-bold px-3 py-1 rounded-full border ${d.color}`}>
              {d.label}
            </span>
          ))}
        </div>

        {/* ── Categories ── */}
        {isLoading ? (
          <div className="space-y-16 mt-14">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="space-y-4">
                <div className="h-8 w-48 bg-[#5c3d2e]/10 animate-pulse rounded mx-auto" />
                <div className="h-px bg-[#5c3d2e]/10" />
                {[1, 2, 3].map(j => (
                  <div key={j} className="flex gap-4">
                    <div className="w-20 h-20 bg-[#5c3d2e]/10 animate-pulse rounded-lg shrink-0" />
                    <div className="flex-1 space-y-2 pt-1">
                      <div className="h-4 w-40 bg-[#5c3d2e]/10 animate-pulse rounded" />
                      <div className="h-3 w-full bg-[#5c3d2e]/05 animate-pulse rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          (categories ?? []).map((cat, ci) => {
            const catProducts = productsByCategory[cat.id] ?? [];
            if (catProducts.length === 0) return null;
            const desc = CATEGORY_DESCRIPTIONS[cat.slug] ?? "";

            return (
              <section key={cat.id} className="mt-16" data-testid={`section-${cat.slug}`}>

                {/* Category heading */}
                <div className="text-center mb-10">
                  <p className="text-[10px] tracking-[0.45em] uppercase text-[#b8860b] font-bold mb-2">
                    ── {String(ci + 1).padStart(2, "0")} ──
                  </p>
                  <h2 className="text-3xl md:text-4xl font-serif text-[#3b1f0f]"
                      data-testid={`heading-${cat.slug}`}>
                    {cat.name}
                  </h2>
                  {desc && (
                    <p className="mt-2 text-sm text-[#5c3d2e]/60 italic max-w-lg mx-auto leading-relaxed">
                      {desc}
                    </p>
                  )}
                  <div className="mt-5 flex items-center justify-center gap-2">
                    <span className="block w-20 h-px bg-[#b8860b]/35" />
                    <span className="text-[#b8860b] text-sm">✦</span>
                    <span className="block w-20 h-px bg-[#b8860b]/35" />
                  </div>
                </div>

                {/* Two-column item grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
                  {catProducts.map((product, pi) => (
                    <div key={product.id} data-testid={`item-${product.id}`}>
                      <div className="flex items-start gap-4 py-5">

                        {/* Thumbnail */}
                        <div className="shrink-0 w-[88px] h-[88px] rounded-xl overflow-hidden border border-[#5c3d2e]/12 shadow-sm">
                          <img
                            src={product.imageUrl || "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=70"}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2 mb-1">
                            <h3 className="font-serif text-[1.05rem] font-bold text-[#3b1f0f] leading-snug">
                              {product.name}
                            </h3>
                            {/* Dotted leader line */}
                            <span
                              className="flex-1 border-b border-dotted border-[#5c3d2e]/25 mx-2 mb-1 shrink min-w-[12px]"
                              aria-hidden="true"
                            />
                            <span className="shrink-0 font-bold text-[#3b1f0f] tabular-nums text-sm">
                              Rs.{Number(product.price).toFixed(0)}
                            </span>
                          </div>

                          <p className="text-[13px] text-[#5c3d2e]/68 leading-relaxed line-clamp-2">
                            {product.description}
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex gap-1.5 flex-wrap">
                              {product.isGlutenFree && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-amber-50 text-amber-800 border-amber-200">GF</span>
                              )}
                              {product.isVegan && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-green-50 text-green-800 border-green-200">VG</span>
                              )}
                              {product.isNutFree && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-sky-50 text-sky-800 border-sky-200">NF</span>
                              )}
                            </div>
                            <button
                              onClick={() => addItem({
                                productId: product.id,
                                productName: product.name,
                                price: product.price,
                                quantity: 1,
                                imageUrl: product.imageUrl,
                              })}
                              className="print:hidden shrink-0 flex items-center gap-1.5 text-[11px] font-bold text-white bg-[#3b1f0f] hover:bg-[#5c3d2e] px-3 py-1.5 rounded-full transition-colors"
                              data-testid={`button-add-${product.id}`}
                            >
                              <ShoppingBag className="w-3 h-3" />
                              Add
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Row divider — dashed, skip last item in each column */}
                      {pi < catProducts.length - 1 && (
                        <div className="border-b border-dashed border-[#5c3d2e]/12 mx-1" />
                      )}
                    </div>
                  ))}
                </div>

                {ci < (categories?.length ?? 0) - 1 && <DiamondDivider />}
              </section>
            );
          })
        )}

        {/* ── Custom Cakes CTA ── */}
        <div className="mt-16 rounded-2xl border border-[#5c3d2e]/15 bg-[#3b1f0f] text-white overflow-hidden shadow-lg">
          <div className="px-8 py-10 text-center">
            <p className="text-[10px] tracking-[0.45em] uppercase text-[#b8860b] font-bold mb-2">
              Signature Service
            </p>
            <h3 className="text-2xl md:text-3xl font-serif mb-3">Custom Celebration Cakes</h3>
            <p className="text-sm text-white/65 max-w-md mx-auto leading-relaxed mb-6">
              Every celebration deserves a cake as unique as the moment. Choose your size, flavour,
              frosting, and decoration — and we'll craft it with love. Minimum 48 hours notice required.
            </p>
            <Link
              href="/custom-cake"
              className="print:hidden inline-flex items-center gap-2 bg-[#b8860b] hover:bg-[#a07800] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
              data-testid="link-design-cake"
            >
              Design Your Cake
            </Link>
          </div>
        </div>

        {/* ── Footer info ── */}
        <div className="mt-14">
          <Ornament />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <MapPin className="w-5 h-5 text-[#b8860b]" />
              <p className="font-serif text-lg text-[#3b1f0f]">Find Us</p>
              <p className="text-xs text-[#5c3d2e]/65 leading-relaxed">
                167-D H Mustaq Solanki Street, Defence Colony,<br />
                Galla Godown, Near UCO Bank, Jajmau,<br />
                Kanpur, Uttar Pradesh 208010
              </p>
              <a
                href="https://maps.app.goo.gl/aLCCP8gubYj4rycK8"
                target="_blank"
                rel="noopener noreferrer"
                className="print:hidden text-[#b8860b] hover:underline text-xs font-semibold"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Phone className="w-5 h-5 text-[#b8860b]" />
              <p className="font-serif text-lg text-[#3b1f0f]">Reach Us</p>
              <a href="tel:07860070444" className="text-xs text-[#5c3d2e]/65 hover:text-[#b8860b] transition-colors">
                07860070444
              </a>
              <p className="text-xs text-[#5c3d2e]/55">
                Mon–Sat: 9 am – 8 pm &nbsp;·&nbsp; Sun: 9 am – 4 pm
              </p>
              <div className="flex gap-4 mt-1 print:hidden">
                <a href="https://www.zomato.com/kanpur/z-bakers-jajmau/order"
                   target="_blank" rel="noopener noreferrer"
                   className="text-xs text-red-500 hover:underline font-semibold">
                  Order on Zomato
                </a>
                <a href="https://www.swiggy.com/city/kanpur/z-bakers-defence-colony-jajmau-rest385504"
                   target="_blank" rel="noopener noreferrer"
                   className="text-xs text-orange-500 hover:underline font-semibold">
                  Order on Swiggy
                </a>
              </div>
            </div>
          </div>
          <p className="text-center text-[10px] text-[#5c3d2e]/35 mt-10 tracking-widest uppercase">
            Z-Bakers Artisan Bakery &nbsp;·&nbsp; All prices inclusive of taxes &nbsp;·&nbsp; Subject to availability
          </p>
        </div>

      </div>

      <style>{`
        @media print {
          .print\\:hidden { display: none !important; }
          body { background: white !important; }
        }
      `}</style>
    </div>
  );
}
