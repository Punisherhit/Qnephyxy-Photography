import { Link, useLocation } from "react-router-dom";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <Camera className="w-8 h-8 text-accent transition-transform group-hover:scale-110" />
            <span className="text-2xl font-bold tracking-tight">LensArt</span>
          </Link>
          
          <nav className="flex items-center gap-6">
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
          </nav>
        </div>
      </div>
    </header>
  );
};
