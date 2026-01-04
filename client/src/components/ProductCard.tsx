import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import type { Product } from "@shared/schema";

export function ProductCard({ product }: { product: Product }) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price / 100);

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        
        <div className="absolute bottom-6 left-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
            View Details <ArrowRight className="ml-2 w-3 h-3" />
          </span>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-white group-hover:text-muted-foreground transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
        </div>
        <span className="text-lg font-display text-white">{formattedPrice}</span>
      </div>
    </Link>
  );
}
