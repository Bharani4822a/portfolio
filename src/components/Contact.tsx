import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "bharani4822a@gmail.com",
      href: "mailto:bharani4822a@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7010306163",
      href: "tel:+917010306163",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Salem, India",
      href: "#",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-background/50" id="contact">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's work together on your next project
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-primary/20 shadow-card">
              <h3 className="text-2xl font-bold mb-6 text-primary">
                Send Me a Message
              </h3>
              <form className="space-y-4">
                <div>
                  <Input
                    placeholder="Your Name"
                    className="bg-muted/50 border-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    className="bg-muted/50 border-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Input
                    placeholder="Subject"
                    className="bg-muted/50 border-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Your Message"
                    rows={5}
                    className="bg-muted/50 border-primary/20 focus:border-primary resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-glow transition-all duration-300"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-primary/20 shadow-card">
              <h3 className="text-2xl font-bold mb-6 text-primary">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h3 className="text-xl font-bold mb-3">Available for Opportunities</h3>
              <p className="text-muted-foreground">
                I'm currently looking for new opportunities and interesting projects. 
                Feel free to reach out if you'd like to work together!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
