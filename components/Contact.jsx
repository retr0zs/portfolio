"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission here
        console.log("Form submitted:", formData)
    }

    return (
        <section id="contact" className="py-20 px-4 bg-secondary/20">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Get In Touch</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                    <div>
                    <h3 className="text-2xl font-semibold mb-4">Let talk about your project</h3>
                    <p className="text-muted-foreground leading-relaxed">
                        I am always interested in hearing about new projects and opportunities. Whether you have a question or
                        just want to say hi, feel free to reach out!
                    </p>
                    </div>

                    <div className="space-y-4">
                    <Card className="p-4 bg-card/50 backdrop-blur-sm border-border flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                        <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium">your.email@example.com</p>
                        </div>
                    </Card>

                    <Card className="p-4 bg-card/50 backdrop-blur-sm border-border flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                        <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium">+1 (555) 123-4567</p>
                        </div>
                    </Card>

                    <Card className="p-4 bg-card/50 backdrop-blur-sm border-border flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                        <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-medium">San Francisco, CA</p>
                        </div>
                    </Card>
                    </div>
                </div>

                {/* Contact Form */}
                <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                                id="message"
                                placeholder="Tell me about your project..."
                                rows={5}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
                            size="lg"
                        >
                            Send Message
                        </Button>
                    </form>
                </Card>
                </div>
            </div>
        </section>
    )
}
