import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GalleryGrid } from "@/components/GalleryGrid";
import { categories } from "@/components/Categories";
import { Button } from "@/components/ui/button";

// Import gallery images
import street1 from "@/assets/gallery/street-1.jpg";
import outdoor1 from "@/assets/gallery/outdoor-1.jpg";
import indoor1 from "@/assets/gallery/indoor-1.jpg";
import birthday1 from "@/assets/gallery/birthday-1.jpg";
import wedding1 from "@/assets/gallery/wedding-1.jpg";
import babyshower1 from "@/assets/gallery/babyshower-1.jpg";
import studio1 from "@/assets/gallery/studio-1.jpg";
import product1 from "@/assets/gallery/product-1.jpg";
import maternity1 from "@/assets/gallery/maternity-1.jpg";
import engagement1 from "@/assets/gallery/engagement-1.jpg";
import family1 from "@/assets/gallery/family-1.jpeg";
import graduation1 from "@/assets/gallery/graduation-1.jpg";
import traditional1 from "@/assets/gallery/traditional-1.jpg";
import sunsets1 from "@/assets/gallery/sunsets-1.jpg";

const galleryImages = [
  { id: "1", src: street1, category: "street", alt: "Street Photography" },
  { id: "2", src: outdoor1, category: "outdoor", alt: "Outdoor Photoshoot" },
  { id: "3", src: indoor1, category: "indoor", alt: "Indoor Studio Portrait" },
  { id: "4", src: birthday1, category: "birthday", alt: "Birthday Celebration" },
  { id: "5", src: wedding1, category: "wedding", alt: "Wedding Ceremony" },
  { id: "6", src: babyshower1, category: "babyshower", alt: "Baby Shower Event" },
  { id: "7", src: studio1, category: "studio", alt: "Studio Portrait Session" },
  { id: "8", src: product1, category: "product", alt: "Product Photography" },
  { id: "9", src: maternity1, category: "maternity", alt: "Maternity Photoshoot" },
  { id: "10", src: engagement1, category: "engagement", alt: "Engagement Session" },
  { id: "11", src: family1, category: "family", alt: "Family Portrait" },
  { id: "12", src: graduation1, category: "graduation", alt: "Graduation Photography" },
  { id: "13", src: traditional1, category: "traditional", alt: "Traditional Cultural Photography" },
  { id: "14", src: sunsets1, category: "sunsets", alt: "Sunset Photography" },
];

const Gallery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-20">
        <div className="container mx-auto px-4 py-16">
          {/* Page Title */}
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Gallery</h1>
            <p className="text-muted-foreground text-lg">
              Browse through my collection of captured moments
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-12 animate-fade-in">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                onClick={() => handleCategoryChange("all")}
                variant={selectedCategory === "all" ? "default" : "outline"}
                className="transition-all duration-300"
              >
                All Photos
              </Button>
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    className="gap-2 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Gallery Grid */}
          <GalleryGrid 
            images={galleryImages} 
            selectedCategory={selectedCategory}
          />

          {/* No Results Message */}
          {galleryImages.filter(img => 
            selectedCategory === "all" || img.category === selectedCategory
          ).length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No photos found in this category yet.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
