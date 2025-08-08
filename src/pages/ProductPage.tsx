import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star, Plus, Minus } from "lucide-react";

const product = {
  id: 1,
  name: "Valencia Sectional Sofa",
  price: 2899,
  originalPrice: 3199,
  rating: 4.9,
  reviews: 127,
  image: "/src/assets/sofa.jpg",
  description:
    "The Valencia Sectional Sofa is the perfect blend of style and comfort. Upholstered in a soft, durable fabric, this sofa features a modern design with clean lines and plush cushions. The modular design allows you to configure it to fit your space, and the high-density foam ensures long-lasting support. It's the ideal centerpiece for any living room.",
  features: [
    "Modular design for versatile configuration",
    "High-density foam cushions for superior comfort",
    "Durable, easy-to-clean fabric",
    "Solid wood frame for long-lasting stability",
  ],
};

export function ProductPage() {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="text-md font-medium ml-1">{product.rating}</span>
              <span className="text-md text-muted-foreground ml-1">
                ({product.reviews} reviews)
              </span>
            </div>
          </div>
          <p className="text-lg text-muted-foreground mb-6">
            {product.description}
          </p>
          <ul className="list-disc list-inside mb-6 text-muted-foreground">
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <div className="flex items-center mb-6">
            <span className="text-3xl font-bold text-foreground">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through ml-4">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleQuantityChange(-1)}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleQuantityChange(1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button size="lg">Add to Cart</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
