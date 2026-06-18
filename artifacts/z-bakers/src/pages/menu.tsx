import { useState } from "react";
import { Link } from "wouter";
import { useListProducts, useListCategories } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function Menu() {
  const [category, setCategory] = useState<string>("");
  const [filters, setFilters] = useState({
    glutenFree: false,
    vegan: false,
    nutFree: false
  });

  const { data: categories } = useListCategories();
  
  // Prepare API params
  const params: any = {};
  if (category && category !== "all") params.category = category;
  if (filters.glutenFree) params.glutenFree = "true";
  if (filters.vegan) params.vegan = "true";
  if (filters.nutFree) params.nutFree = "true";

  const { data: products, isLoading } = useListProducts(params);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault(); // Prevent navigating to detail page
    addItem({
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-border pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Menu</h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Freshly baked everyday. Browse our selection of artisanal breads, pastries, and cakes.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-[180px] bg-card">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories?.map(c => (
                <SelectItem key={c.id} value={c.slug}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <div className="flex items-center gap-4 bg-card px-4 py-2 rounded-md border border-input">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="gf" 
                checked={filters.glutenFree}
                onCheckedChange={(c) => setFilters(f => ({ ...f, glutenFree: !!c }))}
              />
              <label htmlFor="gf" className="text-sm font-medium leading-none">GF</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="v" 
                checked={filters.vegan}
                onCheckedChange={(c) => setFilters(f => ({ ...f, vegan: !!c }))}
              />
              <label htmlFor="v" className="text-sm font-medium leading-none">V</label>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="h-80 bg-muted animate-pulse rounded-lg"></div>
          ))}
        </div>
      ) : products?.length === 0 ? (
        <div className="text-center py-24 bg-card rounded-lg border border-border">
          <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <h3 className="text-xl font-medium text-foreground mb-2">No products found</h3>
          <p className="text-muted-foreground">Try adjusting your filters to see more delicious options.</p>
          <Button 
            variant="outline" 
            className="mt-6"
            onClick={() => { setCategory("all"); setFilters({ glutenFree: false, vegan: false, nutFree: false }); }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products?.map(product => (
            <Link key={product.id} href={`/menu/${product.id}`}>
              <Card className="group cursor-pointer overflow-hidden border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 bg-card h-full flex flex-col">
                <div className="relative h-56 overflow-hidden bg-muted">
                  <img 
                    src={product.imageUrl || 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2'} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.isGlutenFree && <Badge variant="secondary" className="bg-secondary/90 text-xs">GF</Badge>}
                    {product.isVegan && <Badge variant="secondary" className="bg-green-600/90 text-white text-xs">V</Badge>}
                  </div>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="font-bold text-foreground bg-background/90 px-4 py-1 rounded-full text-sm uppercase tracking-wider">Sold Out</span>
                    </div>
                  )}
                </div>
                <CardContent className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-border">
                    <span className="font-bold text-primary text-lg">${product.price.toFixed(2)}</span>
                    <Button 
                      size="sm" 
                      onClick={(e) => handleAddToCart(e, product)}
                      disabled={!product.inStock}
                      className="rounded-full bg-primary hover:bg-primary/90"
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
