import { Camera, MessageCircle, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left side - Branding */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-accent" />
              <span className="text-lg font-bold">Qnephyxy Photography</span>
            </div>
            <p className="text-primary-foreground/60 text-xs">
              © {new Date().getFullYear()} Qnephyxy Photography. All rights reserved.
            </p>
          </div>
          
          {/* Right side - Designer credit */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-primary-foreground/60 text-xs">
              Design by: <span className="font-semibold text-accent">ANTHONY DERIC</span>
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://wa.me/254103120054" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-foreground/60 hover:text-accent transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a 
                href="mailto:antondewin457@gmail.com" 
                className="text-primary-foreground/60 hover:text-accent transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
