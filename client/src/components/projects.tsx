import { Section } from "./ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Sparkles, Zap, Eye, Loader } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  demoLink: string;
  githubLink: string;
  aiFeature: string;
}

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch projects:", err);
        setIsLoading(false);
      });
  }, []);

  return (
    <Section id="projects" className="bg-secondary/20 relative overflow-hidden">
      {/* Background Gradient Orb */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="flex flex-col md:flex-row justify-between items-end mb-16 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
            <span className="text-accent font-mono text-sm tracking-wider uppercase">Innovation Lab</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/50">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-xl text-lg">
            Where architectural precision meets modern web development. 
            Explore my latest deployed applications.
          </p>
        </div>
        <Button variant="outline" className="mt-6 md:mt-0 gap-2 border-primary/20 hover:bg-primary/10 hover:text-primary transition-all group" asChild>
          <a href="https://github.com/wwwaliminoo9223-prog" target="_blank" rel="noreferrer">
            <Github className="w-4 h-4 group-hover:scale-110 transition-transform" /> View GitHub Profile
          </a>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
          <div className="col-span-full flex items-center justify-center py-12">
            <Loader className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : projects.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground">No projects yet</p>
          </div>
        ) : (
          projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full flex flex-col overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_-5px_rgba(var(--primary),0.3)] hover:-translate-y-2">
                <div className="aspect-video overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-60 z-10" />
                  
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center gap-4 backdrop-blur-[2px]">
                     <Button size="sm" className="gap-2 bg-white text-black hover:bg-white/90 transform scale-90 group-hover:scale-100 transition-all duration-300" asChild>
                       <a href={project.demoLink} target="_blank" rel="noreferrer">
                         <Eye className="w-4 h-4" /> Live Demo
                       </a>
                     </Button>
                     <Button size="sm" variant="secondary" className="gap-2 transform scale-90 group-hover:scale-100 transition-all duration-300 delay-75" asChild>
                       <a href={project.githubLink} target="_blank" rel="noreferrer">
                         <Github className="w-4 h-4" /> Source Code
                       </a>
                     </Button>
                  </div>
                  
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  <div className="absolute top-4 right-4 z-20">
                    <Badge variant="outline" className="bg-background/50 backdrop-blur-md border-primary/30 text-xs">
                      <Zap className="w-3 h-3 mr-1 text-yellow-400 fill-yellow-400" /> AI Powered
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-base">{project.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs font-normal bg-secondary/50 border border-transparent hover:border-primary/30 transition-colors">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 text-xs text-muted-foreground flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span><strong className="text-primary">AI Integration:</strong> {project.aiFeature}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </Section>
  );
}
