import { motion } from "framer-motion";
import { ArrowRight, Droplets, Shield, Thermometer } from "lucide-react";
import { Link } from "wouter";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const featuredProducts = products?.filter(p => p.isFeatured) || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
          {/* Hero background - dark moody mountain/water texture */}
          <img 
            src="https://images.unsplash.com/photo-1534237710431-e2fc698436d0?q=80&w=2070&auto=format&fit=crop" 
            alt="Dark Texture" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
        </div>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-6 tracking-widest"
          >
            OBSIDIAN
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light"
          >
            Precision engineered titanium hydration vessels.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link 
              href="/products/1" 
              className="inline-flex items-center px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
            >
              Shop Collection <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Marquee */}
      <div className="bg-white text-black py-4 overflow-hidden whitespace-nowrap border-y border-white/10">
        <div className="animate-marquee inline-block">
          <span className="mx-8 font-display font-bold text-xl tracking-widest">AEROSPACE GRADE TITANIUM</span>
          <span className="mx-8 font-display font-bold text-xl tracking-widest">•</span>
          <span className="mx-8 font-display font-bold text-xl tracking-widest">DOUBLE WALL VACUUM INSULATION</span>
          <span className="mx-8 font-display font-bold text-xl tracking-widest">•</span>
          <span className="mx-8 font-display font-bold text-xl tracking-widest">LIFETIME WARRANTY</span>
          <span className="mx-8 font-display font-bold text-xl tracking-widest">•</span>
          <span className="mx-8 font-display font-bold text-xl tracking-widest">SUSTAINABLY FORGED</span>
        </div>
      </div>

      {/* Featured Products */}
      <section className="py-32 container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-white mb-4">Selected Works</h2>
            <p className="text-muted-foreground">The pinnacle of our craftsmanship.</p>
          </div>
          <Link href="/products/1" className="hidden md:flex items-center text-white hover:text-muted-foreground transition-colors uppercase tracking-widest text-sm font-bold">
            View All <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-[3/4] bg-secondary animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="text-muted-foreground">No products found.</p>
            )}
          </div>
        )}
      </section>

      {/* Technical Specs Section */}
      <section className="py-32 bg-secondary border-t border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-display text-white mb-8">ENGINEERED<br/>PERFECTION</h2>
            <div className="space-y-12">
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-white/5 border border-white/10">
                  <Thermometer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-white font-bold mb-2 uppercase tracking-wide">Thermal Control</h3>
                  <p className="text-muted-foreground">Maintains liquid temperature for 24 hours cold, 12 hours hot through vacuum insulation.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-white/5 border border-white/10">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-white font-bold mb-2 uppercase tracking-wide">Grade 5 Titanium</h3>
                  <p className="text-muted-foreground">The highest strength-to-weight ratio of any metal. Corrosion resistant and biocompatible.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-white/5 border border-white/10">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-white font-bold mb-2 uppercase tracking-wide">Leak Proof Design</h3>
                  <p className="text-muted-foreground">Precision machined cap with medical-grade silicone seals ensures zero spillage.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 relative aspect-square">
            {/* Abstract tech/bottle close up */}
            <img 
              src="https://images.unsplash.com/photo-1602143407151-01114192003f?q=80&w=1974&auto=format&fit=crop" 
              alt="Detail Shot" 
              className="w-full h-full object-cover filter contrast-125"
            />
            <div className="absolute inset-0 border border-white/10 pointer-events-none" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
