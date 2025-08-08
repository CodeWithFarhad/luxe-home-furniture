import { HeroSection } from "@/components/HeroSection";
import { CollectionsShowcase } from "@/components/CollectionsShowcase";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { AboutSection } from "@/components/AboutSection";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { TestimonialsSectionDemo } from "@/components/ui/demo";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div id="top" className="min-h-screen">
      <HeroSection />
      <CollectionsShowcase id="collections" />
      <FeaturedProducts id="products" />
      <AboutSection id="about" />
      <div className="bg-background">
        <FeaturesSectionWithHoverEffects />
      </div>
      <TestimonialsSectionDemo id="testimonials" />
      <CTASection id="contact" />
      <Footer />
    </div>
  );
};

export default Index;
