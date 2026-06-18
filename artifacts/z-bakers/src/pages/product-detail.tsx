import { useState } from "react";
import { useParams, Link } from "wouter";
import { useGetProduct } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShoppingBag, Minus, Plus, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const { data: product, isLoading } = useGetProduct(Number(id), { query: { enabled: !!id, queryKey: ['product', id] } });
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toast } = useToast();

  if (isLoading) {
    return <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-64 w-64 bg-muted rounded-full mb-8"></div>
        <div className="h-8 w-48 bg-muted rounded mb-4"></div>
      </div>
    </div>;
  }

  if (!product) {
    return <div className="container mx-auto px-4 py-16 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <h2 className="text-2xl font-serif mb-4">Product not found</h2>
      <Button asChild variant="outline">
        <Link href="/menu">Back to Menu</Link>
      </Button>
    </div>;
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity,
      imageUrl: product.imageUrl
    });
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your cart.`
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/menu" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="rounded-2xl overflow-hidden bg-muted relative aspect-square border border-border">
          <img 
            src={product.imageUrl || 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2'} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col h-full">
          <div className="mb-6">
            <div className="flex gap-2 mb-4">
              {product.categoryName && (
                <Badge variant="outline" className="text-xs uppercase tracking-wider">{product.categoryName}</Badge>
              )}
              {product.isGlutenFree && <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground text-xs uppercase tracking-wider">Gluten Free</Badge>}
              {product.isVegan && <Badge variant="secondary" className="bg-green-600/90 text-white text-xs uppercase tracking-wider">Vegan</Badge>}
              {product.isNutFree && <Badge variant="secondary" className="bg-blue-600/90 text-white text-xs uppercase tracking-wider">Nut Free</Badge>}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{product.description}</p>
          </div>

          <div className="space-y-6 mb-8 border-t border-border pt-8 flex-1">
            {product.ingredients && (
              <div>
                <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">Ingredients</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{product.ingredients}</p>
              </div>
            )}
            
            {product.allergens && (
              <div className="bg-muted/50 p-4 rounded-lg border border-border">
                <h3 className="font-bold text-foreground mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-500">
                  <AlertCircle className="w-4 h-4" /> Allergens
                </h3>
                <p className="text-muted-foreground text-sm">{product.allergens}</p>
              </div>
            )}
          </div>

          <div className="mt-auto border-t border-border pt-8 flex items-center gap-6">
            {!product.inStock ? (
              <div className="bg-muted text-muted-foreground px-6 py-4 rounded-lg font-bold text-center w-full uppercase tracking-wider">
                Currently Out of Stock
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4 bg-muted/50 rounded-full p-1.5 border border-border">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-10 w-10 rounded-full" 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-8 text-center text-lg font-medium">{quantity}</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-10 w-10 rounded-full" 
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                <Button 
                  size="lg" 
                  className="flex-1 h-14 text-lg rounded-full shadow-md"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
