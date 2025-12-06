import { Camera, MessageCircle, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <Camera className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold">Qnephyxy Photography</span>
          </div>
          
          <p className="text-primary-foreground/60 text-sm text-center">
            © {new Date().getFullYear()} Qnephyxy Photography. All rights reserved.
          </p>
          
          <div className="border-t border-primary-foreground/20 pt-6 w-full max-w-md">
            <p className="text-center text-primary-foreground/60 text-sm mb-2">
              Design by: <span className="font-semibold text-accent">ANTHONY DERIC</span>
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-primary-foreground/60">
              <a 
                href="https://wa.me/254103120054" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                +254 103 120 054
              </a>
              <span>|</span>
              <a 
                href="mailto:antondewin457@gmail.com" 
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                antondewin457@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
