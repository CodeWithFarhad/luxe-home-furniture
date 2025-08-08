import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, Sofa, UtensilsCrossed, Bed, Lamp, Phone, Search, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { HashLink as Link } from 'react-router-hash-link';

type TabItem = 
  | { title: string; icon: any; type?: never }
  | { type: "separator"; title?: never; icon?: never };

export function Navigation() {
  const navigationTabs: TabItem[] = [
    { title: "Home", icon: Home },
    { title: "Living Room", icon: Sofa },
    { title: "Dining", icon: UtensilsCrossed },
    { type: "separator" },
    { title: "Bedroom", icon: Bed },
    { title: "Lighting", icon: Lamp },
  ];

  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/30 backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/#top" className="text-2xl font-serif font-bold text-primary">LuxeHome</Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/#collections" className="text-sm font-medium text-muted-foreground hover:text-primary">Collections</Link>
            <Link to="/#products" className="text-sm font-medium text-muted-foreground hover:text-primary">Products</Link>
            <Link to="/#about" className="text-sm font-medium text-muted-foreground hover:text-primary">About</Link>
            <Link to="/#testimonials" className="text-sm font-medium text-muted-foreground hover:text-primary">Testimonials</Link>
            <Link to="/#contact" className="text-sm font-medium text-muted-foreground hover:text-primary">Contact</Link>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={() => navigate('/cart')}>
              {itemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 justify-center rounded-full p-0"
                >
                  {itemCount}
                </Badge>
              )}
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              <Phone className="h-4 w-4 mr-2" />
              Contact
            </Button>
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs">
                  <div className="flex justify-between items-center py-4">
                    <h2 className="text-lg font-semibold">Menu</h2>
                    <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                      <X className="h-6 w-6" />
                    </Button>
                  </div>
                  <div className="flex flex-col space-y-4">
                    <Link to="/#collections" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Collections</Link>
                    <Link to="/#products" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
                    <Link to="/#about" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                    <Link to="/#testimonials" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</Link>
                    <Link to="/#contact" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
