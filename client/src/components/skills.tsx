import { Section } from "./ui/section";

const skills = [
  { name: "JavaScript", level: 90, category: "Frontend" },
  { name: "HTML & CSS", level: 95, category: "Frontend" },
  { name: "Python", level: 85, category: "Backend/Scripting" },
  { name: "VB.NET", level: 75, category: "Desktop" },
  { name: "React", level: 80, category: "Frontend" },
];

export function Skills() {
  return (
    <Section id="skills">
      <h2 className="text-3xl font-bold mb-12">Technical Arsenal</h2>
      
      <div className="grid gap-8 md:grid-cols-2">
        {skills.map((skill, index) => (
          <div key={skill.name} className="group">
            <div className="flex justify-between mb-2">
              <span className="font-medium text-lg">{skill.name}</span>
              <span className="text-muted-foreground text-sm">{skill.category}</span>
            </div>
            <div className="h-2 bg-secondary w-full overflow-hidden">
              <div 
                className="h-full bg-primary transform origin-left transition-transform duration-1000 ease-out"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
