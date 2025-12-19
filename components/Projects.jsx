import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
    
    const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.",
        tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
        image: "/images/project-1.jpg",
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 2,
        title: "Task Management App",
        description: "Collaborative task management tool with real-time updates, team workspaces, and analytics.",
        tags: ["React", "Node.js", "Socket.io", "MongoDB"],
        image: "images/project-2.jpg",
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 3,
        title: "AI Chat Application",
        description: "Intelligent chatbot application powered by AI with natural language processing capabilities.",
        tags: ["Next.js", "OpenAI", "Tailwind", "Supabase"],
        image: "/images/project-3.jpg",
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 4,
        title: "Portfolio CMS",
        description: "Content management system for creative professionals to showcase their work and manage clients.",
        tags: ["React", "GraphQL", "Prisma", "AWS"],
        image: "/images/project-4.jpg",
        liveUrl: "#",
        githubUrl: "#",
    },
    ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Featured Projects</h2>
        <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project) => (
                    <Card
                        key={project.id}
                        className="overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group p-0!"
                    >
                        <div className="relative h-60 overflow-hidden bg-secondary">
                            <img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map((tag) => (
                                <span
                                key={tag}
                                className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground border border-border"
                                >
                                {tag}
                                </span>
                            ))}
                            </div>

                            <div className="flex items-center gap-3">
                            <Button size="sm" variant="outline" asChild>
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Live Demo
                                </a>
                            </Button>
                            <Button size="sm" variant="ghost" asChild>
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4 mr-2" />
                                Code
                                </a>
                            </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
      </div>
    </section>
  )
}
