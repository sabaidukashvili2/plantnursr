'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  Sun, 
  Droplets, 
  Wind, 
  Leaf,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';


const Button = ({ children, variant = 'primary', className = '' }: { children: React.ReactNode, variant?: 'primary' | 'outline' | 'text', className?: string }) => {
  const baseStyle = "px-8 py-3 transition-all duration-500 ease-out tracking-wide text-sm uppercase font-medium";
  const variants = {
    primary: "bg-emerald-900 text-stone-50 hover:bg-emerald-800 rounded-full",
    outline: "border border-emerald-900 text-emerald-900 hover:bg-emerald-900 hover:text-stone-50 rounded-full",
    text: "text-emerald-900 hover:text-emerald-700 underline-offset-4 hover:underline pl-0"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const ProductCard = ({ title, price, img, tag }: { title: string, price: string, img: string, tag?: string }) => (
  <div className="group cursor-pointer flex flex-col gap-4">
    <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-lg aspect-[3/4] bg-stone-200">
      <img 
        src={img} 
        alt={title} 
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {tag && (
        <span className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm text-emerald-950 text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full">
          {tag}
        </span>
      )}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
      <button className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white text-emerald-900 px-6 py-3 rounded-full text-xs uppercase font-bold shadow-lg hover:shadow-xl">
        Add to Cart
      </button>
    </div>
    <div className="text-center space-y-1">
      <h3 className="font-serif text-xl text-emerald-950 italic">{title}</h3>
      <p className="text-stone-500 text-sm font-medium">{price}</p>
    </div>
  </div>
);

const ServiceCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex flex-col items-center text-center space-y-4 p-8 border border-stone-200 hover:border-emerald-900/30 transition-colors duration-300 rounded-2xl bg-white/50">
    <div className="p-4 bg-stone-100 rounded-full text-emerald-900">
      <Icon size={24} strokeWidth={1.5} />
    </div>
    <h4 className="font-serif text-lg text-emerald-950">{title}</h4>
    <p className="text-stone-600 text-sm leading-relaxed max-w-xs">{desc}</p>
  </div>
);

export default function SusanRoseNursery() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-emerald-950 selection:bg-rose-200 selection:text-emerald-950 font-sans">
      
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-stone-50/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              <Menu strokeWidth={1.5} />
            </button>
            <a href="#" className="text-2xl md:text-3xl font-serif font-medium tracking-tight text-emerald-950">
              Susan Rose<span className="text-rose-400">.</span>
            </a>
          </div>

          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-emerald-900/80 font-medium">
            {['Shop', 'Our Roots', 'Workshops', 'Care Guide'].map((item) => (
              <a key={item} href="#" className="hover:text-emerald-950 transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hidden md:block text-sm font-medium">Account</a>
            <div className="relative cursor-pointer group">
              <ShoppingBag strokeWidth={1.5} size={22} />
              <span className="absolute -top-1 -right-1 h-2 w-2 bg-rose-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-stone-50 flex flex-col items-center justify-center space-y-8">
          <button onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-8">
            <X size={32} strokeWidth={1} />
          </button>
          {['Shop', 'Our Roots', 'Workshops', 'Care Guide', 'Account'].map((item) => (
            <a key={item} href="#" className="font-serif text-3xl italic text-emerald-950 hover:text-rose-500 transition-colors">
              {item}
            </a>
          ))}
        </div>
      )}

      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-5 space-y-8 z-10">
            <span className="inline-block text-rose-500 font-bold tracking-[0.2em] uppercase text-xs">
              Est. 2024 • Botanical Curator
            </span>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] text-emerald-950">
              Cultivating <br />
              <span className="italic text-emerald-900/80">Serenity</span> for <br />
              your home.
            </h1>
            <p className="text-stone-600 text-lg leading-relaxed max-w-md">
              We don’t just sell plants; we curate living art. Discover rare foliage, hand-thrown ceramics, and the knowledge to make them thrive.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button>Explore Collection</Button>
              <Button variant="text" className="flex items-center gap-2 group">
                Watch our film <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          <div className="md:col-span-7 relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=2070&auto=format&fit=crop" 
                alt="Lush indoor nursery" 
                className="w-full h-[600px] object-cover rounded-t-[20rem] rounded-b-2xl shadow-2xl shadow-emerald-900/10"
              />
            </div>
            
            <div className="absolute -bottom-10 -left-10 md:bottom-10 md:-left-12 bg-stone-50 p-6 rounded-full shadow-xl z-20 animate-spin-slow hidden md:block">
               <svg className="w-32 h-32 text-emerald-900" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path id="circlePath" fill="none" stroke="none" d="M 20, 50 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0" />
                <text className="text-[9px] uppercase font-bold tracking-[0.25em] fill-current">
                  <textPath href="#circlePath">
                    Susan Rose Nursery • Organic • Rare •
                  </textPath>
                </text>
              </svg>
              <Leaf className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-rose-400" size={24} />
            </div>

            <div className="absolute top-1/2 right-[-5%] w-64 h-64 bg-rose-200/30 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </header>

      <div className="w-full bg-emerald-900 py-4 overflow-hidden">
        <div className="flex gap-8 whitespace-nowrap animate-marquee text-stone-300 text-sm uppercase tracking-[0.3em]">
          {Array(10).fill("• Rare Species • Native Plants • Hand-made Ceramics • Workshop Events ").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-emerald-950">Weekly Arrivals</h2>
              <p className="text-stone-500 max-w-sm">Hand-picked every Tuesday morning. Acclimated to indoor environments for your peace of mind.</p>
            </div>
            <Button variant="outline">View All Plants</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            <ProductCard 
              title="Ficus Lyrata Standard" 
              price="$145.00" 
              img="https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=987&auto=format&fit=crop" 
            />
            <ProductCard 
              title="Monstera Deliciosa" 
              price="$65.00" 
              img="https://plus.unsplash.com/premium_photo-1665408511551-525a24a75ac5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9uc3RlcmElMjBkZWxpY2lvc2F8ZW58MHx8MHx8fDA%3D" 
            />
            <ProductCard 
              title="Olive Tree (Olea)" 
              price="$85.00" 
              img="https://images.unsplash.com/photo-1601238884151-88a7092027bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG9saXZlJTIwdHJlZXxlbnwwfHwwfHx8MA%3D%3D" 
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-stone-100 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[600px] w-full">
            <img 
              src="https://images.unsplash.com/photo-1463320898484-cdee8141c787?q=80&w=2070&auto=format&fit=crop" 
              alt="Hands potting" 
              className="absolute top-0 left-0 w-3/4 h-3/4 object-cover rounded-r-[10rem] rounded-bl-2xl z-10 shadow-xl"
            />
            <img 
              src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=2072&auto=format&fit=crop" 
              alt="Detail leaf" 
              className="absolute bottom-0 right-0 w-2/3 h-2/3 object-cover rounded-l-[10rem] rounded-tr-2xl shadow-lg grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              We believe nature is the ultimate <span className="text-emerald-700 italic">luxury</span>.
            </h2>
            <div className="space-y-6 text-stone-600 leading-relaxed">
              <p>
                Susan Rose began as a small garden patch in the backyard of a crowded city. It was a refuge—a place to breathe. Today, we extend that refuge to you.
              </p>
              <p>
                Unlike big-box garden centers, every stem here is inspected for health, pest-free assurance, and root quality. We don't just sell you a plant; we equip you with the soil biology knowledge to keep it thriving for decades.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-4 border-t border-stone-300/50">
              <div>
                <h4 className="font-serif text-2xl text-emerald-900">150+</h4>
                <p className="text-xs uppercase tracking-wider text-stone-500 mt-1">Rare Varieties</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-emerald-900">100%</h4>
                <p className="text-xs uppercase tracking-wider text-stone-500 mt-1">Health Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-stone-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-emerald-950 mb-4">More Than Just a Nursery</h2>
            <p className="text-stone-500">Comprehensive botanical services to help your green space flourish.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ServiceCard 
              icon={Sun}
              title="Interior Scaping" 
              desc="Custom plant styling designed for your home's specific light conditions and humidity levels." 
            />
            <ServiceCard 
              icon={Droplets}
              title="Repotting & Care" 
              desc="Bring your root-bound plants to us. We use our house-mixed organic substrates for optimal growth." 
            />
            <ServiceCard 
              icon={Wind}
              title="The Greenhouse" 
              desc="Join our weekend workshops on propagation, terrarium building, and pest management." 
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-emerald-900 text-stone-100 text-center">
        <div className="container mx-auto max-w-xl space-y-8">
          <Leaf className="mx-auto text-rose-300" size={40} strokeWidth={1} />
          <h2 className="font-serif text-4xl md:text-5xl">Join the Garden Club</h2>
          <p className="text-emerald-200/80">
            Receive seasonal care tips, first access to rare drops, and invitations to our workshops.
          </p>
          <form className="flex flex-col md:flex-row gap-4 w-full">
            <input 
              type="email" 
              placeholder="your@email.com" 
              className="flex-1 bg-emerald-800/50 border border-emerald-700 text-stone-100 placeholder-emerald-500/70 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400/50"
            />
            <button className="bg-stone-100 text-emerald-950 px-8 py-3 rounded-full font-medium hover:bg-rose-200 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-emerald-950 text-stone-400 py-16 px-6 border-t border-emerald-900">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-stone-100">Susan Rose.</h3>
              <p className="text-sm leading-relaxed max-w-xs">
                Cultivating connections between people and plants. Rooted in quality, grown with love.
              </p>
              <div className="flex gap-4">
                <Instagram className="hover:text-rose-400 cursor-pointer transition-colors" size={20} />
                <Facebook className="hover:text-rose-400 cursor-pointer transition-colors" size={20} />
                <Twitter className="hover:text-rose-400 cursor-pointer transition-colors" size={20} />
              </div>
            </div>
            
            <div>
              <h4 className="text-stone-100 font-serif mb-6">Explore</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-rose-300 transition-colors">Shop All Plants</a></li>
                <li><a href="#" className="hover:text-rose-300 transition-colors">Ceramics & Pots</a></li>
                <li><a href="#" className="hover:text-rose-300 transition-colors">Tools & Soil</a></li>
                <li><a href="#" className="hover:text-rose-300 transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-stone-100 font-serif mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-rose-300 transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-rose-300 transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-rose-300 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-rose-300 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-stone-100 font-serif mb-6">Visit Us</h4>
              <address className="not-italic text-sm space-y-3">
                <p>1200 Botanical Ave,</p>
                <p>Portland, OR 97205</p>
                <p className="pt-2">Daily: 10am — 6pm</p>
                <p>hello@susanrose.com</p>
              </address>
            </div>
          </div>
          
          <div className="border-t border-emerald-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-wide opacity-60">
            <p>&copy; 2025 Susan Rose Nursery. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-stone-100">Privacy Policy</a>
              <a href="#" className="hover:text-stone-100">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 12s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}