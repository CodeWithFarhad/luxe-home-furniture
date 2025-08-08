import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const testimonials = [
  {
    author: {
      name: "Emily Carter",
      handle: "@emilydesigns",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    },
    text: "The craftsmanship of my new dining table is simply exquisite. It's the centerpiece of my home now.",
  },
  {
    author: {
      name: "James Anderson",
      handle: "@jamesdecor",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    text: "I'm so impressed with the quality and comfort of my new sofa. It's both stylish and incredibly cozy.",
  },
  {
    author: {
      name: "Olivia Martinez",
      handle: "@olivialiving",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    text: "My custom-designed bookshelf is a dream come true. It fits perfectly in my space and looks stunning.",
  },
];

interface TestimonialsSectionDemoProps {
  id: string;
}

export function TestimonialsSectionDemo({ id }: TestimonialsSectionDemoProps) {
  return (
    <TestimonialsSection
      id={id}
      title="What Our Customers Are Saying"
      description="Discover why our customers love our furniture and service."
      testimonials={testimonials}
    />
  );
}
