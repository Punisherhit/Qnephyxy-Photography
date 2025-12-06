import { Button } from "@/components/ui/button";
import { MessageCircle, Facebook, Instagram, Twitter, Mail } from "lucide-react";

const socialLinks = [
  {
    name: "WhatsApp",
    icon: MessageCircle,
    url: "https://wa.me/254703180048",
    color: "hover:bg-green-500 hover:text-white",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com/qnephyxyphotography",
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/qnephyxyphotography",
    color: "hover:bg-pink-600 hover:text-white",
  },
  {
    name: "Twitter",
    icon: Twitter,
    url: "https://twitter.com/qnephyxyphotography",
    color: "hover:bg-sky-500 hover:text-white",
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">Let's Connect</h2>
            <p className="text-xl text-primary-foreground/80">
              Ready to capture your special moments? Get in touch through your preferred platform
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className={`w-full h-full flex flex-col items-center justify-center gap-3 p-6 border-primary-foreground/20 bg-transparent text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-glow ${social.color}`}
                  >
                    <Icon className="w-8 h-8" />
                    <span className="text-sm font-medium">{social.name}</span>
                  </Button>
                </a>
              );
            })}
          </div>

          <div className="pt-8 space-y-2 text-primary-foreground/60 animate-fade-in">
            <a 
              href="mailto:nephyxylynquarta96@gmail.com" 
              className="flex items-center justify-center gap-2 hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4" />
              nephyxylynquarta96@gmail.com
            </a>
            <a 
              href="https://wa.me/254703180048" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 hover:text-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              +254 703 180 048
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
