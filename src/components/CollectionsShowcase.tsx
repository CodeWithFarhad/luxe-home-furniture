import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import furnitureCollection1 from "@/assets/furniture-collection-1.jpg";
import furnitureCollection2 from "@/assets/furniture-collection-2.jpg";
import furnitureCollection3 from "@/assets/furniture-collection-3.jpg";
import furnitureCollection4 from "@/assets/furniture-collection-4.jpg";
import bed1 from "@/assets/bed1.jpg";
import bed2 from "@/assets/bed2.jpg";
import bed3 from "@/assets/bed3.jpg";
import sofa from "@/assets/sofa.jpg";
import sofa2 from "@/assets/sofa2.jpg";
import sofa3 from "@/assets/sofa3.jpg";
import sofa4 from "@/assets/sofa4.jpg";
import sofa5 from "@/assets/sofa5.jpg";
import sofa6 from "@/assets/sofa6.jpg";
import table from "@/assets/table.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface CollectionsShowcaseProps {
  id: string;
}

export function CollectionsShowcase({ id }: CollectionsShowcaseProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const collections = [
    { id: 1, title: "Modern Living", description: "Contemporary sofas, sectionals, and accent chairs", image: furnitureCollection1 },
    { id: 2, title: "Elegant Dining", description: "Dining sets, tables, and storage solutions", image: furnitureCollection2 },
    { id: 3, title: "Luxury Bedroom", description: "Premium beds, nightstands, and dressers", image: furnitureCollection3 },
    { id: 4, title: "Designer Spaces", description: "Curated collections for the modern home", image: furnitureCollection4 },
    { id: 5, title: "Cozy Bed 1", description: "Relax in style with our premium beds.", image: bed1 },
    { id: 6, title: "Cozy Bed 2", description: "Elegant and comfortable beds for your home.", image: bed2 },
    { id: 7, title: "Cozy Bed 3", description: "Modern designs for restful nights.", image: bed3 },
    { id: 8, title: "Sofa Classic", description: "Classic sofa for your living room.", image: sofa },
    { id: 9, title: "Sofa Modern", description: "Modern sofa with premium comfort.", image: sofa2 },
    { id: 10, title: "Sofa Chic", description: "Chic and stylish sofa.", image: sofa3 },
    { id: 11, title: "Sofa Elegant", description: "Elegant sofa for any decor.", image: sofa4 },
    { id: 12, title: "Sofa Cozy", description: "Cozy up with this plush sofa.", image: sofa5 },
    { id: 13, title: "Sofa Deluxe", description: "Deluxe comfort and design.", image: sofa6 },
    { id: 14, title: "Golden Table", description: "Elegant golden table centerpiece.", image: table },
  ];

  return (
    <section id={id} className="py-16 lg:py-24 bg-gradient-warm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Our Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated furniture collections, each designed to bring beauty 
            and functionality to every corner of your home.
          </p>
        </motion.div>
        
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-3 gap-6 [column-fill:_balance]">{/* Masonry layout */}
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
              className="mb-6 break-inside-avoid group"
            >
              <div className="relative overflow-hidden rounded-xl shadow-warm transition-all duration-500 group-hover:shadow-[0_8px_32px_0_rgba(255,215,0,0.5),0_1.5px_8px_0_rgba(255,215,0,0.25)] group-hover:border-yellow-300 border border-transparent group-hover:-translate-y-3 group-hover:scale-105">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105 h-96 md:h-[28rem] lg:h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/10 via-yellow-100/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
                  <div className="p-4 text-center">
                    <h3 className="text-xl font-serif font-bold text-white mb-2 drop-shadow">{collection.title}</h3>
                    <p className="text-sm text-white mb-1 drop-shadow">{collection.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
