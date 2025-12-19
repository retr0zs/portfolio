import { Card } from "@/components/ui/card";

export function About() {
    return (
        <section id="about" className="py-20 px-4">
            <div className="container mx-auto max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">About Me</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

                <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-border">
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            Hi! I am a passionate full-stack developer with a love for creating beautiful, functional web experiences. With expertise in modern frameworks and technologies, I specialize in building scalable applications that solve real-world problems.
                        </p>

                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                        My journey in software development started several years ago, and since then, I have worked on diverse projects ranging from e-commerce platforms to data visualization tools. I am constantly learning and adapting to new technologies to stay at the forefront of web development.
                        </p>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                        When I am not coding, you can find me contributing to open-source projects, writing technical articles, or exploring the latest trends in technology. I believe in writing clean, maintainable code and creating intuitive user experiences.
                        </p>
                    </div>
                </Card>
            </div>
        </section>
    )
}
