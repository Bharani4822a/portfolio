import { Card } from "@/components/ui/card";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "Cloud Computing Intern",
      company: "BrainoVision",
      location: "Salem",
      duration: "Jul 2024 - Oct 2024",
      responsibilities: [
        "Worked on cloud infrastructure and deployment strategies",
        "Gained hands-on experience with various cloud technologies",
      ],
      gradient: "from-primary/20 to-accent/20",
    },
    {
      role: "Web Development Intern",
      company: "Codsoft",
      location: "Remote",
      duration: "Dec 2023 - Jan 2024",
      responsibilities: [
        "Developed responsive web applications using modern frameworks",
        "Implemented front-end features and optimized performance",
      ],
      gradient: "from-accent/20 to-secondary/20",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background/50 to-background" id="experience">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            My professional journey and internships
          </p>
        </div>

        <div className="grid py-10 md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/50 transition-all duration-500 hover:shadow-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-32 bg-gradient-to-br ${exp.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                <Briefcase className="h-16 w-16 text-foreground/20 group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-lg font-semibold text-muted-foreground">
                    {exp.company}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
