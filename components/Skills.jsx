import { Card } from "@/components/ui/card"
import { Code2, Database, Layout, Server, Smartphone, Zap } from "lucide-react"

export function Skills() {
    
    const skillCategories = [
        {
            icon: Code2,
            title: "Frontend",
            skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
        },
        {
            icon: Server,
            title: "Backend",
            skills: ["Node.js", "Express", "Python", "REST APIs", "GraphQL"],
        },
        {
            icon: Database,
            title: "Database",
            skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase"],
        },
        {
            icon: Layout,
            title: "Design",
            skills: ["Figma", "UI/UX", "Responsive Design", "Accessibility", "Animation"],
        },
        {
            icon: Zap,
            title: "Tools",
            skills: ["Git", "Docker", "CI/CD", "Testing", "Vercel"],
        },
        {
            icon: Smartphone,
            title: "Mobile",
            skills: ["React Native", "Progressive Web Apps", "Mobile-First Design"],
        },
    ]

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Skills & Expertise</h2>
        <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.title}
                className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
