import { useGetFeaturedProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
const heroImg = "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1600&q=80";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star } from "lucide-react";

export default function Home() {
  const { data: featuredProducts, isLoading } = useGetFeaturedProducts();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Artisan bakery display" 
            className="w-full h-full object-cover brightness-[0.6]"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 drop-shadow-lg">
            Artisan Baking,<br/>Crafted with Love
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
            Warm, luxurious, handcrafted pastries and custom cakes for your most special moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 rounded-full border-none">
              <Link href="/menu">Explore Our Menu</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg px-8 py-6 rounded-full backdrop-blur-sm">
              <Link href="/custom-cake">Design a Custom Cake</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-primary mb-4">Our Signatures</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most beloved creations, baked fresh daily using traditional methods and the finest ingredients.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-96 bg-muted animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts?.slice(0, 3).map(product => (
                <Link key={product.id} href={`/menu/${product.id}`}>
                  <Card className="group cursor-pointer overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-background h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={product.imageUrl || 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2'} 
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
                        <span className="font-medium text-primary">${product.price.toFixed(2)}</span>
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

      {/* Custom Cake CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-secondary">Dreaming of something special?</h2>
          <p className="text-lg opacity-90 mb-10 leading-relaxed">
            From elegant wedding tiers to whimsical birthday creations, our master bakers can bring your vision to life. Design your perfect cake with our easy 5-step custom order wizard.
          </p>
          <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-10 py-6 rounded-full border-none shadow-lg">
            <Link href="/custom-cake">Start Designing</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
