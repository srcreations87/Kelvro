import { useRoute } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetails() {
  const [match, params] = useRoute("/products/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: product, isLoading, error } = useProduct(id);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  if (isLoading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="animate-pulse text-white font-display text-xl tracking-widest">LOADING...</div>
    </div>
  );

  if (error || !product) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-white font-display text-xl tracking-widest">PRODUCT NOT FOUND</div>
    </div>
  );

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price / 100);

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart",
      description: `${quantity} x ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-24 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-secondary relative overflow-hidden group">
              <img 
                src={product.imageUrl} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-white/5 pointer-events-none" />
            </div>
            {/* Thumbnails (Mock) */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors" />
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-center h-full">
            <div className="border-b border-white/10 pb-8 mb-8">
              <span className="text-muted-foreground uppercase tracking-widest text-sm mb-4 block">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                {product.name}
              </h1>
              <p className="text-2xl font-light text-white mb-8">{formattedPrice}</p>
              <p className="text-muted-foreground leading-relaxed text-lg font-light">
                {product.description}
              </p>
            </div>

            <div className="space-y-8">
              {/* Features List */}
              {product.features && (
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Specifications</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-muted-foreground flex items-center text-sm">
                        <span className="w-1 h-1 bg-white rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="pt-8 flex flex-col sm:flex-row gap-6">
                <div className="flex items-center border border-white/20 h-14">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 text-white hover:text-white/70 h-full"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-white font-mono">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 text-white hover:text-white/70 h-full"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <Button 
                  onClick={handleAddToCart}
                  className={cn(
                    "flex-1 h-14 rounded-none bg-white text-black hover:bg-gray-200",
                    "font-bold uppercase tracking-widest text-sm transition-all"
                  )}
                >
                  <ShoppingBag className="mr-2 w-4 h-4" />
                  Add to Cart - {(product.price * quantity / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
