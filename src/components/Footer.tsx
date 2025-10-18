import { Camera } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Camera className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold">LensArt</span>
          </div>
          
          <p className="text-primary-foreground/60 text-sm text-center">
            © {new Date().getFullYear()} LensArt Photography. All rights reserved.
          </p>
          
          <div className="flex gap-6 text-sm text-primary-foreground/60">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
