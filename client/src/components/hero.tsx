import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Code, Box, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/holographic_architectural_data_visualization_abstract.png";
import profileImage from "@assets/IMG_7738_1763747977309.jpg";

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 100]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground pt-16">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Architectural Background"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150 animate-pulse"></div>
      </div>

      {/* Floating 3D Elements (Simulated) */}
      <motion.div style={{ y: y1, opacity }} className="absolute top-1/4 left-10 hidden lg:block text-primary/20">
        <Box size={120} strokeWidth={0.5} />
      </motion.div>
      <motion.div style={{ y: y2, opacity }} className="absolute bottom-1/4 right-10 hidden lg:block text-accent/20">
        <Layers size={120} strokeWidth={0.5} />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border border-primary/30 rounded-full bg-primary/5 backdrop-blur-md hover:bg-primary/10 transition-colors cursor-default"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-primary text-xs font-bold tracking-wider uppercase">Architecting Digital Solutions</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-[0.9] bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-100 to-gray-400 drop-shadow-lg">
            Ali <br /> Minoui
          </h1>
          
          <div className="h-px w-24 bg-gradient-to-r from-primary to-transparent mb-6" />
          
          <h2 className="text-xl md:text-2xl text-foreground/90 font-light mb-6 flex items-center gap-3">
            <Code className="text-primary" />
            Frontend Developer & Architect
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed border-l-2 border-primary/20 pl-6">
            I fuse <strong>architectural precision</strong> with <strong>AI-driven development</strong> to build structured, immersive web experiences. My work bridges the gap between complex logic and elegant design.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-base px-8 h-14 bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_-5px_rgba(var(--primary),0.5)] hover:shadow-[0_0_30px_-5px_rgba(var(--primary),0.6)] transition-all duration-300 rounded-full group" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore My Projects <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 h-14 border-primary/20 hover:bg-primary/5 hover:text-primary backdrop-blur-sm rounded-full transition-all duration-300" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* Interactive "Holographic" Element Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden lg:flex justify-center relative perspective-1000"
        >
          <div className="relative w-[500px] h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-[80px] animate-pulse" />
            
            {/* Rotating Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="w-full h-full border border-primary/20 rounded-full absolute inset-0 flex items-center justify-center"
            >
              <div className="w-[80%] h-[80%] border border-dashed border-accent/20 rounded-full" />
            </motion.div>
            <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
               className="absolute inset-16 border-2 border-primary/10 rounded-full flex items-center justify-center"
            >
               <div className="w-4 h-4 bg-accent rounded-full absolute top-0 shadow-[0_0_10px_var(--accent)]" />
            </motion.div>
            
            {/* Central Profile Image */}
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-64 h-64 relative group">
                 <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl">
                   <img 
                    src={profileImage} 
                    alt="Ali Minoui" 
                    className="w-full h-full object-cover"
                   />
                 </div>
                 <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black/80 border border-primary/50 rounded-full backdrop-blur-md text-xs font-bold text-primary uppercase tracking-widest whitespace-nowrap">
                   System Online
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-primary transition-colors cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Initialize Scroll</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </div>
  );
}
