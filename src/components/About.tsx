import photographerImg from "@/assets/photographer.jpg";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative animate-slide-up">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-strong">
              <img 
                src={photographerImg} 
                alt="Qnephyxy Photography" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl -z-10" />
          </div>

          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">Qnephyxy</h2>
              <p className="text-accent text-xl font-medium">Professional Photographer</p>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Passionate about capturing authentic moments that tell your unique story. 
              From intimate weddings to corporate events, I bring creativity, professionalism, and a keen eye for detail to every project.
            </p>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Services</h3>
              <ul className="grid grid-cols-2 gap-3">
                {[
                  "Wedding Photography",
                  "Portrait Sessions",
                  "Event Coverage",
                  "Product Photography",
                  "Family Portraits",
                  "Corporate Events",
                  "Baby Showers",
                  "Maternity Shoots"
                ].map((service) => (
                  <li key={service} className="flex items-center gap-2 text-muted-foreground">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
