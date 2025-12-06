import { Link, useLocation } from "react-router-dom";
import { Camera, Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactLinks = [
  {
    icon: Phone,
    label: "WhatsApp",
    href: "https://wa.me/254703180048",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:nephyxylynquarta96@gmail.com",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://facebook.com/qnephyxyphotography",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com/qnephyxyphotography",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/qnephyxyphotography",
  },
];

export const Header = () => {
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-charcoal text-primary-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 md:gap-6 flex-wrap text-sm">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <Camera className="w-8 h-8 text-accent transition-transform group-hover:scale-110" />
              <span className="text-xl font-bold tracking-tight">Qnephyxy Photography</span>
            </Link>
            
            <nav className="flex items-center gap-4">
              <Link to="/">
                <Button variant={!isGalleryPage ? "default" : "ghost"} size="sm">
                  Home
                </Button>
              </Link>
              <Link to="/gallery">
                <Button variant={isGalleryPage ? "default" : "ghost"} size="sm">
                  Gallery
                </Button>
              </Link>
              <a href="#contact">
                <Button variant="ghost" size="sm">
                  Contact
                </Button>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
