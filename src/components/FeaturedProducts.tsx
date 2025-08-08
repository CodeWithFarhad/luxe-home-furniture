import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import furnitureCollection1 from "@/assets/furniture-collection-1.jpg";
import furnitureCollection2 from "@/assets/furniture-collection-2.jpg";
import furnitureCollection3 from "@/assets/furniture-collection-3.jpg";
import furnitureCollection4 from "@/assets/furniture-collection-4.jpg";
import bed1 from "@/assets/bed1.jpg";
import sofa from "@/assets/sofa.jpg";
import sofa2 from "@/assets/sofa2.jpg";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface FeaturedProductsProps {
  id: string;
}

export function FeaturedProducts({ id }: FeaturedProductsProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const products = [
    {
      id: 1,
      name: "Valencia Sectional Sofa",
      price: 2899,
      originalPrice: 3199,
      rating: 4.9,
      reviews: 127,
      image: sofa,
      badge: "Best Seller",
      isNew: false,
      description: "A spacious and comfortable sectional sofa, perfect for large living rooms. Upholstered in premium fabric with a sturdy wooden frame.",
      features: ["Premium fabric upholstery", "Modular design", "Solid wood frame", "Easy to clean"]
    },
    {
      id: 2,
      name: "Modern Dining Table Set",
      price: 1599,
      originalPrice: null,
      rating: 4.8,
      reviews: 89,
      image: furnitureCollection2,
      badge: "New Arrival",
      isNew: true,
      description: "Sleek and contemporary dining table set with seating for six. Made from high-quality tempered glass and polished steel.",
      features: ["Tempered glass top", "Polished steel base", "Seating for 6", "Modern design"]
    },
    {
      id: 3,
      name: "Luxury King Bed Frame",
      price: 1299,
      originalPrice: 1499,
      rating: 4.9,
      reviews: 156,
      image: bed1,
      badge: "Limited Edition",
      isNew: false,
      description: "Experience ultimate comfort with this luxurious king-size bed frame. Features a plush headboard and sturdy construction.",
      features: ["King size", "Plush upholstered headboard", "Solid wood slats", "Easy assembly"]
    },
    {
      id: 4,
      name: "Designer Coffee Table",
      price: 799,
      originalPrice: null,
      rating: 4.7,
      reviews: 73,
      image: furnitureCollection4,
      badge: "Featured",
      isNew: false,
      description: "A unique and stylish coffee table designed to be the focal point of your living space. Crafted from exotic wood with a minimalist design.",
      features: ["Exotic wood construction", "Minimalist design", "Spacious surface", "Hand-finished"]
    },
    {
      id: 5,
      name: "Ergonomic Office Chair",
      price: 599,
      originalPrice: 699,
      rating: 4.8,
      reviews: 94,
      image: furnitureCollection3,
      badge: "Sale",
      isNew: false,
      description: "Boost your productivity with this ergonomic office chair. Designed for maximum comfort and support during long working hours.",
      features: ["Adjustable lumbar support", "Breathable mesh back", "Smooth-rolling casters", "High-density foam seat"]
    },
    {
      id: 6,
      name: "Classic Bedside Table",
      price: 399,
      originalPrice: 499,
      rating: 4.7,
      reviews: 61,
      image: furnitureCollection1,
      badge: "Classic",
      isNew: false,
      description: "A timeless bedside table with a drawer and open shelf for convenient storage. Made from durable solid wood with a classic finish.",
      features: ["Solid wood construction", "Single drawer", "Open storage shelf", "Classic design"]
    },
    {
      id: 7,
      name: "Luxury Sofa Set",
      price: 3499,
      originalPrice: 3899,
      rating: 4.9,
      reviews: 142,
      image: sofa2,
      badge: "Luxury",
      isNew: true,
      description: "Indulge in luxury with this exquisite sofa set. Features deep seating, plush cushions, and elegant detailing.",
      features: ["Plush velvet upholstery", "Deep seating", "Decorative throw pillows included", "Hand-carved legs"]
    },
    {
      id: 8,
      name: "Modern Bookshelf",
      price: 899,
      originalPrice: 1099,
      rating: 4.8,
      reviews: 77,
      image: furnitureCollection3,
      badge: "Modern",
      isNew: false,
      description: "Organize your collection with this stylish modern bookshelf. Features multiple shelves and a sturdy, minimalist design.",
      features: ["Open-back design", "Five spacious shelves", "Durable laminate finish", "Easy to assemble"]
    }
  ];

  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleProductClick = (product) => {
    navigate(`/product-details`, { state: product });
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <section id={id} className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Featured Products
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl">
            Discover our most popular and newest furniture pieces, curated to bring style and comfort to your home.
          </p>
          <Button variant="outline">
            View All Products
          </Button>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
            >
              <Card
                className="group flex-shrink-0 w-full cursor-pointer overflow-hidden border-0 shadow-warm transition-all duration-500 group-hover:shadow-[0_8px_32px_0_rgba(255,215,0,0.5),0_1.5px_8px_0_rgba(255,215,0,0.25)] group-hover:border-yellow-300 border border-transparent group-hover:-translate-y-3 group-hover:scale-105"
              >
                <div className="relative overflow-hidden" onClick={() => handleProductClick(product)}>
                  <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                  <Badge
                    className={`absolute top-4 left-4 ${
                      product.isNew ? 'bg-green-500 hover:bg-green-500' : 'bg-primary hover:bg-primary'
                    }`}
                  >
                    {product.badge}
                  </Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button size="sm" className="gradient-hero" onClick={(e) => handleProductClick(product)}>
                      Quick View
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-medium ml-1">{product.rating}</span>
                      <span className="text-sm text-muted-foreground ml-1">
                        ({product.reviews})
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-foreground">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Button size="sm" variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors" onClick={(e) => handleAddToCart(e, product)}>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
