import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Camera, 
  Sun, 
  Home, 
  Cake, 
  Heart, 
  Baby, 
  Aperture,
  Package,
  Users,
  Sparkles,
  UserCircle2,
  GraduationCap,
  Landmark,
  Sunset
} from "lucide-react";

export const categories = [
  { id: "street", name: "Street Photoshoots", icon: Camera },
  { id: "outdoor", name: "Outdoor Shoots", icon: Sun },
  { id: "indoor", name: "Indoor Shoots", icon: Home },
  { id: "birthday", name: "Birthday Events", icon: Cake },
  { id: "wedding", name: "Weddings", icon: Heart },
  { id: "babyshower", name: "Baby Showers", icon: Baby },
  { id: "studio", name: "Studio Sessions", icon: Aperture },
  { id: "product", name: "Product Photography", icon: Package },
  { id: "maternity", name: "Maternity Shoots", icon: Users },
  { id: "engagement", name: "Engagements", icon: Sparkles },
  { id: "family", name: "Family Portraits", icon: UserCircle2 },
  { id: "graduation", name: "Graduation", icon: GraduationCap },
  { id: "traditional", name: "Traditional", icon: Landmark },
  { id: "sunsets", name: "Sunsets", icon: Sunset },
];

export const Categories = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Photography Categories</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my work across various photography styles and specializations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link 
                key={category.id} 
                to={`/gallery?category=${category.id}`}
                className="group animate-zoom-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Button
                  variant="outline"
                  className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 hover:scale-105 hover:shadow-strong"
                >
                  <Icon className="w-8 h-8" />
                  <span className="text-sm font-medium text-center leading-tight">
                    {category.name}
                  </span>
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
