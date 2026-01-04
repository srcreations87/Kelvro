import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-display font-bold tracking-widest text-white mb-6">KELVRO</h2>
            <p className="text-muted-foreground max-w-sm mb-8">
              Forged from titanium. Designed for the adventurous. 
              Premium hydration vessels that withstand the test of time.
            </p>
            <div className="flex space-x-4">
              {['Instagram', 'Twitter', 'Facebook'].map(social => (
                <a key={social} href="#" className="text-sm uppercase tracking-wider text-white hover:text-muted-foreground transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Explore</h3>
            <ul className="space-y-4">
              <li><Link href="/products" className="text-muted-foreground hover:text-white transition-colors">Shop All</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors">Warranty</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Stay Updated</h3>
            <p className="text-muted-foreground text-sm mb-4">Subscribe for exclusive releases.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-none text-white placeholder:text-white/20 focus:ring-0 w-full p-0"
              />
              <button className="text-white uppercase text-xs font-bold hover:text-white/70">Join</button>
            </div>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Kelvro Inc. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
