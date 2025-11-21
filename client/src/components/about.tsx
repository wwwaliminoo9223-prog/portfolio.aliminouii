import { Section } from "./ui/section";
import { GraduationCap, Code2, Building2 } from "lucide-react";

export function About() {
  return (
    <Section id="about" className="bg-secondary/30">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12">
        <div>
           <h2 className="text-3xl font-bold mb-6">About Me</h2>
           <div className="w-12 h-1 bg-accent mb-6" />
        </div>
        
        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
          <p>
            I am Ali Minoui, a front-end developer with a unique background in Architectural Engineering. 
            This dual discipline allows me to approach web development with a keen eye for structure, 
            balance, and aesthetic precision.
          </p>
          <p>
             Currently working as a programmer at the D-Tile factory, I combine technical coding skills 
             with design thinking to solve complex problems. My journey involves rigorous training in 
             both architectural principles and modern programming languages.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
            <div className="space-y-2">
              <GraduationCap className="w-6 h-6 text-accent mb-2" />
              <h3 className="font-semibold text-foreground">Education</h3>
              <p className="text-sm">Bachelor's in Architectural Engineering</p>
            </div>
            <div className="space-y-2">
              <Code2 className="w-6 h-6 text-accent mb-2" />
              <h3 className="font-semibold text-foreground">Training</h3>
              <p className="text-sm">3 Semesters Python<br/>2 Semesters Intl. JS</p>
            </div>
             <div className="space-y-2">
              <Building2 className="w-6 h-6 text-accent mb-2" />
              <h3 className="font-semibold text-foreground">Current Role</h3>
              <p className="text-sm">Programmer at D-Tile Factory</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
