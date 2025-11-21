import { Section } from "./ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid md:grid-cols-2 gap-12 md:gap-24">
        <div>
          <h2 className="text-3xl font-bold mb-6">Let's Build Together</h2>
          <p className="text-muted-foreground mb-8">
            Whether you have a project in mind or just want to connect, feel free to reach out. 
            I'm always open to discussing new opportunities.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                <a href="mailto:hello@aliminoui.dev" className="font-medium hover:underline">hello@aliminoui.dev</a>
              </div>
            </div>
            
             {/* Placeholder contact info */}
             <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Location</p>
                <p className="font-medium">Available Remote</p>
              </div>
            </div>
          </div>
        </div>
        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Name</label>
              <Input id="name" placeholder="John Doe" className="bg-background" />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input id="email" type="email" placeholder="john@example.com" className="bg-background" />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <Textarea id="message" placeholder="Tell me about your project..." className="min-h-[150px] bg-background" />
          </div>
          <Button className="w-full" size="lg">Send Message</Button>
        </form>
      </div>
    </Section>
  );
}
