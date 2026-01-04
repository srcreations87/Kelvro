import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Intro */}
        <div className="container mx-auto px-6 mb-24 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">FORGED IN FIRE</h1>
          <p className="text-xl md:text-2xl font-light text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Kelvro was born from a simple obsession: to create the most durable, 
            high-performance hydration vessel on Earth.
          </p>
        </div>

        {/* Full width image */}
        <div className="w-full h-[60vh] relative mb-24">
          <img 
            src="https://pixabay.com/get/g4fe47a5ca9f893a5a34731c818ee0eb644dfbd325c90b45290e30dd668d9102918ae7cb92dfe83cb9b81ef10a5da32750a4c16e6f09d7a6584f4febb29db71c4_1280.jpg" 
            alt="Welding Sparks" 
            className="w-full h-full object-cover grayscale opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Content Blocks */}
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h2 className="text-3xl font-display text-white mb-6">WHY TITANIUM?</h2>
              <div className="w-20 h-1 bg-white mb-8" />
              <p className="text-muted-foreground text-lg font-light leading-relaxed mb-6">
                Steel rusts. Plastic degrades. Glass shatters. Titanium endures.
              </p>
              <p className="text-muted-foreground text-lg font-light leading-relaxed">
                Named after the Titans of Greek mythology, titanium has the highest strength-to-density ratio of any metallic element. It is biocompatible, non-toxic, and resistant to corrosion even in seawater. For Kelvro, there was no other choice.
              </p>
            </div>
            <div className="bg-secondary aspect-square relative border border-white/10 p-8 flex items-center justify-center">
               <div className="text-[200px] font-display font-bold text-white/5 select-none absolute">Ti</div>
               <div className="text-center relative z-10">
                 <div className="text-6xl font-bold text-white mb-2">22</div>
                 <div className="text-xl text-muted-foreground uppercase tracking-widest">Titanium</div>
                 <div className="text-sm text-muted-foreground mt-2">47.867</div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1 bg-secondary aspect-square relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop" 
                  alt="Nature" 
                  className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                />
             </div>
             <div className="order-1 md:order-2">
              <h2 className="text-3xl font-display text-white mb-6">SUSTAINABILITY</h2>
              <div className="w-20 h-1 bg-white mb-8" />
              <p className="text-muted-foreground text-lg font-light leading-relaxed mb-6">
                We don't believe in recycling. We believe in products that never need to be thrown away.
              </p>
              <p className="text-muted-foreground text-lg font-light leading-relaxed">
                A Kelvro bottle is designed to be the last bottle you ever buy. By creating permanent goods, we eliminate the cycle of consumption and waste. If your Kelvro ever fails, we repair it. We never replace it.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
