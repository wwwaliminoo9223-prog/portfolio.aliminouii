import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_architectural_white_and_grey_geometric_pattern.png";

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Architectural Background"
          className="w-full h-full object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-sm md:text-base font-medium tracking-widest uppercase text-primary/60 mb-4">
            Frontend Developer & Architectural Engineer
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[0.9]">
            Ali <br /> Minoui
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mb-8 leading-relaxed">
            Crafting structured, elegant digital experiences with the precision of an architect and the creativity of a developer.
          </p>
          <div className="flex gap-4">
            <a href="#contact" className="bg-primary text-primary-foreground px-8 py-3 text-sm font-medium hover:bg-primary/90 transition-colors">
              Get in Touch
            </a>
            <a href="#experience" className="border border-primary/20 px-8 py-3 text-sm font-medium hover:bg-primary/5 transition-colors">
              View Work
            </a>
          </div>
        </motion.div>

        {/* Abstract Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden md:block relative"
        >
          <div className="aspect-square border border-primary/10 relative p-8">
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary" />
            
            <div className="w-full h-full bg-primary/5 backdrop-blur-sm p-8 flex items-center justify-center">
              <div className="space-y-2 text-right">
                 <div className="text-6xl font-bold text-primary/20">01</div>
                 <div className="text-sm uppercase tracking-widest">Design</div>
                 <div className="w-12 h-[1px] bg-primary/20 ml-auto" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-bounce">
        <div className="w-[1px] h-12 bg-primary/20" />
      </div>
    </div>
  );
}
