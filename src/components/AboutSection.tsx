import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Leaf, Users, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface AboutSectionProps {
  id: string;
}

export function AboutSection({ id }: AboutSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Award,
      title: "Excellence in Craft",
      description: "Every piece is meticulously crafted by skilled artisans using time-honored techniques."
    },
    {
      icon: Leaf,
      title: "Sustainable Materials",
      description: "We source only eco-friendly, responsibly harvested materials for all our furniture."
    },
    {
      icon: Users,
      title: "Customer-Centric",
      description: "Your satisfaction is our priority. We work with you to create the perfect space."
    },
    {
      icon: Clock,
      title: "Timeless Design",
      description: "Our pieces combine classic elegance with modern functionality to last generations."
    }
  ];

  return (
    <section id={id} className="py-16 lg:py-24 bg-gradient-warm relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <Badge variant="outline" className="mb-4">
            Our Story
          </Badge>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-8">
            Crafting Beautiful Homes Since 2008
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
            <p className="text-lg">
              At LuxeHome, we believe that furniture is more than just functional pieces—it's the foundation 
              of memories, comfort, and personal expression. For over 15 years, we've been dedicated to 
              creating exceptional furniture that transforms houses into homes.
            </p>
            <p>
              Our journey began with a simple mission: to make luxury furniture accessible without 
              compromising on quality or craftsmanship. Today, we're proud to serve over 10,000 
              satisfied customers across the country.
            </p>
            <p>
              Every piece in our collection is carefully selected or custom-designed to meet our 
              exacting standards for beauty, durability, and comfort. We work directly with skilled 
              craftspeople and sustainable suppliers to ensure that each item tells a story of 
              quality and care.
            </p>
          </div>
          
          <blockquote className="mt-8 max-w-3xl mx-auto pl-6 border-l-4 border-primary text-left">
            <p className="text-lg italic text-foreground">
              "We don't just sell furniture—we help create the backdrop for life's most 
              precious moments."
            </p>
            <footer className="mt-3">
              <cite className="text-sm font-medium text-primary">
                Sarah Chen, Founder & Creative Director
              </cite>
            </footer>
          </blockquote>
        </motion.div>
        
        {/* Values Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
            >
              <Card
                className="bg-card shadow-warm hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 hover:scale-105"
              >
                <CardContent className="p-6">
                  <div className="mb-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">{value.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
