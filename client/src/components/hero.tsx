import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_architectural_abstract_background_with_neon_accents.png";

export function Hero() {
  return (
    <div id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Architectural Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-block px-3 py-1 mb-6 border border-primary/30 rounded-full bg-primary/10 backdrop-blur-sm">
            <span className="text-primary text-xs font-bold tracking-wider uppercase">Available for freelance</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[0.95] bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
            Ali <br /> Minoui
          </h1>
          
          <h2 className="text-xl md:text-2xl text-primary font-medium mb-6 flex items-center gap-3">
            <span className="w-12 h-[2px] bg-primary"></span>
            Frontend Developer & Architect
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-md mb-8 leading-relaxed">
            I build structured, immersive digital experiences. Bridging the gap between architectural precision and creative coding.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="text-base px-8 h-12 bg-primary hover:bg-primary/90 text-background font-bold">
              View My Work <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 h-12 border-primary/20 hover:bg-primary/10">
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* 3D/Abstract Decorative Element - Mobile hidden */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden md:flex justify-end relative"
        >
          <div className="relative w-[400px] h-[400px] border border-primary/20 rounded-full animate-[spin_60s_linear_infinite]">
            <div className="absolute inset-4 border border-dashed border-primary/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            <div className="absolute inset-12 border border-primary/5 rounded-full" />
            
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-64 h-64 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </div>
  );
}
