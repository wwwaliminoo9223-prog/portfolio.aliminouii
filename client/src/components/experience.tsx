import { Section } from "./ui/section";

export function Experience() {
  return (
    <Section id="experience" className="bg-secondary/30">
      <h2 className="text-3xl font-bold mb-12">Experience</h2>
      
      <div className="relative border-l border-border ml-4 md:ml-6 space-y-12">
        <div className="relative pl-8 md:pl-12">
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-accent" />
          <div className="text-sm text-accent mb-1 font-mono">Present</div>
          <h3 className="text-2xl font-bold mb-2">Programmer</h3>
          <h4 className="text-lg text-muted-foreground mb-4">D-Tile Factory</h4>
          <p className="text-muted-foreground max-w-2xl">
            Applying programming expertise to industrial processes. Integrating technical solutions within a manufacturing environment.
          </p>
        </div>

        <div className="relative pl-8 md:pl-12">
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-border" />
          <div className="text-sm text-muted-foreground mb-1 font-mono">Ongoing</div>
          <h3 className="text-2xl font-bold mb-2">Freelance Developer</h3>
          <h4 className="text-lg text-muted-foreground mb-4">Self-Employed</h4>
          <p className="text-muted-foreground max-w-2xl">
            Delivering custom web solutions for diverse clients. Specializing in responsive front-end development and user interface design.
          </p>
        </div>
      </div>
    </Section>
  );
}
