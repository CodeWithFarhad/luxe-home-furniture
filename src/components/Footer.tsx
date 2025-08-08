import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { name: "About Us", href: "#" },
    { name: "Collections", href: "#" },
    { name: "Custom Design", href: "#" },
    { name: "Showrooms", href: "#" },
  ];

  const customerService = [
    { name: "Contact Us", href: "#" },
    { name: "Shipping Info", href: "#" },
    { name: "Returns", href: "#" },
    { name: "Warranty", href: "#" },
  ];

  const policies = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
    { name: "Accessibility", href: "#" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary-glow">LuxeHome</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Transforming houses into homes with luxury furniture that combines 
              timeless design, exceptional quality, and affordable elegance.
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2 text-primary-glow" />
                1-800-LUXE-HOME
              </div>
              <div className="flex items-center text-sm">
                <Mail className="h-4 w-4 mr-2 text-primary-glow" />
                hello@luxehome.com
              </div>
              <div className="flex items-center text-sm">
                <MapPin className="h-4 w-4 mr-2 text-primary-glow" />
                Multiple showroom locations
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-glow">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary-glow transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-glow">Customer Service</h4>
            <ul className="space-y-2">
              {customerService.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary-glow transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-glow">Legal</h4>
            <ul className="space-y-2 mb-6">
              {policies.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary-glow transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Social Media */}
            <div>
              <h5 className="font-semibold mb-3 text-primary-glow">Follow Us</h5>
              <div className="flex space-x-3">
                <Button size="icon" variant="ghost" className="text-background hover:text-primary-glow hover:bg-background/10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-background hover:text-primary-glow hover:bg-background/10">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-background hover:text-primary-glow hover:bg-background/10">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <Separator className="my-8 bg-background/20" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm opacity-80">
          <p>&copy; 2024 LuxeHome. All rights reserved.</p>
          <p>Crafted with ❤️ for beautiful homes</p>
        </div>
      </div>
    </footer>
  );
}