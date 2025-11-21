import { Section } from "./ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid md:grid-cols-2 gap-12 md:gap-24">
        <div>
          <h2 className="text-4xl font-bold mb-6">Let's Build Together</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Whether you have a project in mind or just want to connect, feel free to reach out. 
            I'm always open to discussing new opportunities.
          </p>
          
          <div className="grid gap-6">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-1">Email</p>
                  <a href="mailto:www.aliminoo9223@gmail.com" className="font-medium hover:text-primary transition-colors text-lg break-all">www.aliminoo9223@gmail.com</a>
                </div>
              </CardContent>
            </Card>
            
             <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-1">Location</p>
                  <p className="font-medium text-lg">Available Remote</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <Input id="name" placeholder="John Doe" className="bg-background border-input focus:border-primary" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input id="email" type="email" placeholder="john@example.com" className="bg-background border-input focus:border-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium">Subject</label>
              <Input id="subject" placeholder="Project Inquiry" className="bg-background border-input focus:border-primary" />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <Textarea id="message" placeholder="Tell me about your project..." className="min-h-[150px] bg-background border-input focus:border-primary resize-none" />
            </div>
            <Button className="w-full h-12 text-base font-bold" size="lg">
              Send Message <Send className="ml-2 w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}
