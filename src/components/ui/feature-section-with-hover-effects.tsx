import { cn } from "@/lib/utils";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";

export function FeaturesSectionWithHoverEffects() {
  const features = [
    {
      title: "Premium Materials",
      description:
        "Crafted from the finest woods, metals, and fabrics sourced globally.",
      icon: <IconTerminal2 />,
    },
    {
      title: "Custom Design",
      description:
        "Personalize every piece to match your unique style and space.",
      icon: <IconEaseInOut />,
    },
    {
      title: "Affordable Luxury",
      description:
        "High-end furniture at competitive prices without compromising quality.",
      icon: <IconCurrencyDollar />,
    },
    {
      title: "Lifetime Warranty",
      description: "We stand behind our craftsmanship with comprehensive coverage.",
      icon: <IconCloud />,
    },
    {
      title: "Fast Delivery",
      description: "Express shipping available with white-glove delivery service.",
      icon: <IconRouteAltLeft />,
    },
    {
      title: "Expert Support",
      description:
        "Our design consultants are available to help create your perfect space.",
      icon: <IconHelp />,
    },
    {
      title: "Satisfaction Guarantee",
      description:
        "Love it or return it within 30 days for a full refund.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      title: "Sustainable Practices",
      description: "Eco-friendly materials and responsible manufacturing processes.",
      icon: <IconHeart />,
    },
  ];
  return (
    <div className="py-10">
      <h2 className="text-4xl font-bold text-center mb-10">Why Choose Us?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r  py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-amber-warm/20 dark:from-amber-deep/30 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-amber-warm/20 dark:from-amber-deep/30 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-bronze dark:text-amber-warm">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-border group-hover/feature:bg-primary transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-foreground">
          {title}
        </span>
      </div>
      <p className="text-sm text-muted-foreground max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};
