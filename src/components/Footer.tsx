import { Camera, MessageCircle, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left side - Branding */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-accent" />
              <span className="text-lg font-bold">Qnephyxy Photography</span>
            </div>
            <p className="text-secondary-foreground/60 text-xs">
              © {new Date().getFullYear()} Qnephyxy Photography. All rights reserved.
            </p>
          </div>
          
          {/* Center-right - Designer credit */}
          <div className="flex flex-col items-center gap-1 md:mr-20">
            <p className="text-secondary-foreground/60 text-xs">
              Design by: <span className="font-semibold text-accent">ANTHONY DERIC</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 text-xs">
              <a 
                href="https://wa.me/254103120054" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-secondary-foreground/60 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>+254 103 120 054</span>
              </a>
              <a 
                href="mailto:antondewin457@gmail.com" 
                className="flex items-center gap-1 text-secondary-foreground/60 hover:text-accent transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>antondewin457@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
