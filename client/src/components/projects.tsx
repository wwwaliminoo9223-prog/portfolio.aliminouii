import { Section } from "./ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Layers } from "lucide-react";

const projects = [
  {
    title: "Industrial Dashboard",
    description: "A real-time monitoring dashboard for manufacturing metrics at D-Tile factory.",
    tags: ["React", "Python", "WebSocket", "Data Viz"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    link: "#",
    github: "#"
  },
  {
    title: "Architectural Portfolio",
    description: "Minimalist portfolio template designed for architects and interior designers.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800",
    link: "#",
    github: "#"
  },
  {
    title: "E-Commerce Platform",
    description: "Custom VB.NET application for inventory management and sales tracking.",
    tags: ["VB.NET", "SQL", "Desktop App"],
    image: "https://images.unsplash.com/photo-1556742046-6264664257fd?auto=format&fit=crop&q=80&w=800",
    link: "#",
    github: "#"
  }
];

export function Projects() {
  return (
    <Section id="projects" className="bg-secondary/20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-xl">
            A selection of work showcasing the intersection of architectural logic and software engineering.
          </p>
        </div>
        <Button variant="outline" className="mt-4 md:mt-0 gap-2">
          <Github className="w-4 h-4" /> View All Code
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card key={index} className="group overflow-hidden border-border/50 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="aspect-video overflow-hidden relative">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center gap-4">
                 <Button size="icon" variant="secondary" className="rounded-full">
                   <ExternalLink className="w-4 h-4" />
                 </Button>
              </div>
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
