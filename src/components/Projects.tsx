import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Mental Health Chatbot",
      description: "AI-powered wellness assistant with mood tracking, journaling, CBT guidance, and empathetic conversational flow. Features sentiment-based recommendation engine with secure input handling.",
      tech: ["Python", "Dialogflow", "GPT APIs", "Firebase", "REST APIs"],
      gradient: "from-primary/20 to-accent/20",
    },
    {
      title: "Matrimony Website",
      description: "Professional freelance platform with comprehensive features including login/sign-in, profile creation, payment gateway integration, and advanced search functionality for finding potential matches.",
      tech: ["React", "Firebase", "Payment Gateway", "REST APIs"],
      gradient: "from-accent/20 to-secondary/20",
    },
    {
      title: "Hand Gesture Car",
      description: "IoT project enabling car control via hand gestures using camera-based recognition. Designed for physically challenged users with Raspberry Pi and L298N motor driver integration.",
      tech: ["Python", "Raspberry Pi", "Computer Vision", "L298N Driver"],
      gradient: "from-secondary/20 to-primary/20",
    },
    {
      title: "Virtual Lab with Docker & WireGuard",
      description: "Network management solution featuring virtual lab using Docker containerization with fixed IPs. Configured secure VPN using WireGuard with NAT routing for enhanced security.",
      tech: ["Docker", "WireGuard", "Networking", "VPN"],
      gradient: "from-primary/20 to-secondary/20",
    },
  ];

  return (
    <section className="py-20 px-4 bg-background/50" id="projects">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Some of my recent work
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/50 transition-all duration-500 hover:shadow-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                <div className="relative z-10 text-6xl font-bold text-foreground/10 group-hover:scale-110 transition-transform">
                  {project.title.substring(0, 2)}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-primary/50 hover:bg-primary/10 hover:border-primary"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-primary/50 hover:bg-primary/10 hover:border-primary"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
