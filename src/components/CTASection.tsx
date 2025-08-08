import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface CTASectionProps {
  id: string;
}

export function CTASection({ id }: CTASectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id={id} className="py-16 lg:py-24 gradient-luxury text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6">
            Get 15% Off Your First Order
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join our newsletter and be the first to know about new arrivals, exclusive deals, 
            and design inspiration. Plus, enjoy 15% off your first purchase!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="pl-10 bg-white/90 border-white/20 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-glow">
              Subscribe
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <p className="text-sm opacity-80">
            *No spam, unsubscribe anytime. By subscribing, you agree to our privacy policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
