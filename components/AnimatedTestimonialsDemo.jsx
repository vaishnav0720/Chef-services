import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function AnimatedTestimonialsDemo() {
  const baseTestimonials = [
    {
      quote:
        "Authentic flavors crafted with care. Bringing the taste of home to your table.",
      name: "Sanjeev Kapoor",
      designation: "Celebrity Chef",
      src: "/chef-1.png",
    },
    {
      quote:
        "Food should be a celebration. I love curating experiences that feel special.",
      name: "Vikas Khanna",
      designation: "Michelin-star Chef",
      src: "/chef-2.png",
    },
    {
      quote:
        "Indian cuisine is diverse and beautiful—every region tells a story.",
      name: "Garima Arora",
      designation: "Chef & Restaurateur",
      src: "/chef-4.png",

    },
    {
      quote:
        "Comfort food with bold flavors. That's the magic I aim for.",
      name: "Ranveer Brar",
      designation: "Chef & TV Host",
      src: "/chef-3.png",
    },
    {
      quote:
        "From street food to fine dining—Indian food is a journey.",
      name: "Saransh Goila",
      designation: "Chef & Entrepreneur",
      src: "/chef-5.png",
    },
  ];
  return <AnimatedTestimonials testimonials={baseTestimonials} />;
}
