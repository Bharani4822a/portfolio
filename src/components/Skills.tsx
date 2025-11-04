import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: ["HTML5", "CSS3", "React.js", "JavaScript", "Responsive Design"],
      color: "from-primary to-primary/70",
    },
    {
      category: "Cloud & DevOps",
      skills: ["Cloud Computing", "Docker", "Kubernetes", "CCNA Networking"],
      color: "from-accent to-accent/70",
    },
    {
      category: "Programming Languages",
      skills: ["Python", "Java"],
      color: "from-secondary to-secondary/70",
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "REST APIs", "Firebase", "Figma","n8n"],
      color: "from-pink-500 to-purple-500",
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-4 bg-gradient-to-b from-background to-background/50"
    >
      <div className="container max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/50 transition-all duration-500 hover:shadow-card group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="mb-6">
                <div
                  className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} mb-4 group-hover:scale-105 transition-transform`}
                >
                  <h3 className="text-lg font-bold text-background">
                    {category.category}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="bg-muted/50 hover:bg-muted transition-all duration-300 hover:scale-110 cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
