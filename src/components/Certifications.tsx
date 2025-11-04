import { Award } from "lucide-react";

const certifications = [
  {
    title: "CCNA - Infosys Springboard",
    description: "Completed Cisco Certified Network Associate training with Infosys Springboard.",
  },
  {
    title: "Fundamentals of Docker & Kubernetes - Scaler Masterclass",
    description: "Learned Docker containerization, orchestration, and Kubernetes fundamentals.",
  },
  {
    title: "Cisco Networking Foundations - LinkedIn Learning",
    description: "Gained hands-on experience in basic networking and routing concepts.",
  },
];

const CertificationSection = () => {
  return (
    <section
      id="certifications"
      className="relative py-20 bg-gradient-to-br from-background via-background/95 to-primary/5 overflow-hidden"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 px-4 mt-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Certifications
          </h2>
          <p className="text-muted-foreground text-lg mt-8">
            Verified credentials that demonstrate my technical knowledge and expertise.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 gap-8 px-6 md:px-0">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="relative bg-card/40 backdrop-blur-sm border border-primary/10 rounded-2xl p-10 shadow-lg hover:shadow-glow hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-5 shadow-md">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">{cert.title}</h3>
              <p className="text-muted-foreground text-center text-lg leading-relaxed">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationSection;
