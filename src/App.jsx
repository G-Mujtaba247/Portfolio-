import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Mail, ExternalLink, ArrowRight, Code } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { projects, userDetails } from './data/projects'

function App() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-sans selection:bg-primary/20">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <span className="text-xl font-bold tracking-tighter hover:text-primary/80 cursor-pointer">
                        {userDetails.name?.split(' ')[0] || 'Alex'}<span className="text-primary">.dev</span>
                    </span>
                    <div className="hidden md:flex gap-6 items-center">
                        <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</a>
                        <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
                        <Button variant="outline" size="sm" >Resume</Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-6">
                <div className="container mx-auto max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div className="inline-block px-3 py-1 bg-secondary rounded-full text-secondary-foreground text-sm font-medium mb-4 animate-fade-in">
                            Available for work
                        </div>
                        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-tight">
                            Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">digital experiences</span> that inspire.
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                            {userDetails.bio}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="gap-2 text-md h-12 px-8">
                                View Work <ArrowRight className="h-4 w-4" />
                            </Button>
                            <div className="flex gap-4">
                                {userDetails.socials && Object.entries(userDetails.socials).map(([platform, link]) => (
                                    <Button key={platform} variant="ghost" size="icon" onClick={() => window.open(link, '_blank')}>
                                        {platform === 'github' && <Github className="h-5 w-5" />}
                                        {platform === 'twitter' && <Twitter className="h-5 w-5" />}
                                        {platform === 'linkedin' && <Linkedin className="h-5 w-5" />}
                                        {platform === 'dribbble' && <ExternalLink className="h-5 w-5" />}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-20 bg-secondary/20">
                <div className="container mx-auto px-6 max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mb-12 space-y-4"
                    >
                        <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
                        <p className="text-muted-foreground">A selection of my recent work.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl hover:border-primary/20 transition-all duration-300 h-full flex flex-col group bg-card">
                                    <div className="relative overflow-hidden aspect-video">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <Button variant="secondary" className="gap-2">
                                                View Project <ExternalLink className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                    <CardHeader>
                                        <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                                        <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="mt-auto">
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map(tag => (
                                                <Badge key={tag} variant="secondary" className="bg-secondary/50">{tag}</Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About/Stats Section */}
            <section id="about" className="py-20">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                I'm a passionate developer with a knack for creating intuitive and dynamic user interfaces.
                                My journey began with {projects[0]?.tags[0] || 'code'}, and I've since expanded my stack to include modern frameworks and tools.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                I believe in cleaner code, pixels perfection, and accessible design.
                                When I'm not coding, you can find me exploring new design trends on Dribbble or contributing to open source.
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="p-6 bg-secondary/30 border rounded-xl">
                                    <h4 className="text-3xl font-bold text-primary">{userDetails.experience || "3+"}</h4>
                                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-1">Experience</p>
                                </div>
                                <div className="p-6 bg-secondary/30 border rounded-xl">
                                    <h4 className="text-3xl font-bold text-primary">{userDetails.projectsCompleted || "20+"}</h4>
                                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-1">Projects</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                            <div className="relative bg-card border border-border p-8 rounded-2xl shadow-2xl">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3 border-b pb-4">
                                        <Code className="h-6 w-6 text-primary" />
                                        <h3 className="font-semibold text-xl">Tech Stack</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {['React', 'Tailwind CSS', 'Typescript', 'Next.js', 'HTML', 'CSS', 'Javascript', 'Node.js', 'Git', 'Github', 'Antigravity', 'cursor', 'Figma', 'Shadcn UI', 'Dribble'].map(tech => (
                                            <Badge key={tech} variant="outline" className="text-sm py-1.5 px-3 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">{tech}</Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t bg-card/50">
                <div className="container mx-auto px-6 max-w-5xl flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-muted-foreground">© 2024 {userDetails.name}. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href={userDetails.socials?.github || "#"} className="text-muted-foreground hover:text-foreground transition-colors"><Github className="h-5 w-5" /></a>
                        <a href={userDetails.socials?.twitter || "#"} className="text-muted-foreground hover:text-foreground transition-colors"><Twitter className="h-5 w-5" /></a>
                        <a href={userDetails.socials?.linkedin || "#"} className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin className="h-5 w-5" /></a>
                        <a href={`mailto:${userDetails.email}`} className="text-muted-foreground hover:text-foreground transition-colors"><Mail className="h-5 w-5" /></a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
