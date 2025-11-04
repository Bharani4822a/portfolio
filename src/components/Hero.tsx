import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Download } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background/95 to-primary/5"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container relative py-20">
        {/* Grid layout for left image and right text */}
        <div className="grid md:grid-cols-2 items-center">
          {/* Left Side: Profile Image */}
          <div className="flex md:justify-center pr-20 md:pr-20 px-3">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full animate-glow" />
              <div className="relative w-full h-full rounded-full border-4 border-card overflow-hidden bg-muted shadow-lg">
                <img
                  src={profileImage}
                  alt="Bharanidharan.A"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Text and Buttons */}
          <div className="space-y-6 text-center md:text-left">
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Bharanidharan A
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground font-light">
                Front-End Developer | Cloud Computing | Docker Specialist
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Passionate about React, cloud computing, and Docker. Building innovative
                projects with technical excellence and creativity.
              </p>
            </div>

            {/* Buttons */}
            <div
              className="flex flex-wrap gap-4 justify-center md:justify-start animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:shadow-glow transition-all duration-300 hover:scale-105"
                asChild
              >
                <a href="mailto:bharani4822a@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Get In Touch
                </a>
              </Button>

              {/* Download Resume Button */}
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:scale-105"
                asChild
              >
                <a
                  href="/Bharanidharan_A_Resume.pdf"
                  download="Bharanidharan_A_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div
              className="flex gap-4 justify-center md:justify-start animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              <a href="https://github.com/Bharani4822a" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Github className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="https://www.linkedin.com/in/bharanidharan-a-networking-engineer"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-5 w-5" />
                </Button>
              </a>
              <a href="mailto:bharani4822a@gmail.com">
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Mail className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
