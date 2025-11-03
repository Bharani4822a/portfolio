import { Card } from "@/components/ui/card";
import { Code2, Palette, Zap, Sparkles } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable and scalable code following best practices",
    },
    {
      icon: Palette,
      title: "Design First",
      description: "Creating beautiful interfaces with attention to detail",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Building fast and optimized web applications",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Staying updated with latest web technologies",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background/50">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate about creating exceptional digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div className="space-y-6">
            <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-primary/20 shadow-card hover:shadow-glow transition-all duration-500">
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                Hello! I'm Bharanidharan.A
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A passionate front-end developer with expertise in React, cloud computing, and Docker, aiming to contribute to innovative projects by leveraging technical and leadership skills.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dedicated to delivering impactful results while fostering creativity and collaboration in a dynamic environment.
              </p>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-primary">Education</p>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium">Bachelor of Engineering in Computer Science</span> (2022-2026)<br />
                  Knowledge Institute of Technology, CGPA: 7.22
                </p>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
