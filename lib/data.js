import {
  Calendar,
  Video,
  CreditCard,
  User,
  FileText,
  ShieldCheck,
} from "lucide-react";

// JSON data for features
export const features = [
  {
    icon: <User className="h-6 w-6 text-orange-400" />,
    title: "Create Your Profile",
    description:
      "Sign up and complete your profile to get personalized chef recommendations and services.",
  },
  {
    icon: <Calendar className="h-6 w-6 text-orange-400" />,
    title: "Book Chefs",
    description:
      "Browse chef profiles, check availability, and book services that fit your schedule.",
  },
  {
    icon: <Video className="h-6 w-6 text-orange-400" />,
    title: "Video Consultation",
    description:
      "Connect with chefs through secure, high-quality video sessions from the comfort of your home.",
  },
  {
    icon: <CreditCard className="h-6 w-6 text-orange-400" />,
    title: "Service Credits",
    description:
      "Purchase credit packages that fit your culinary needs with our simple subscription model.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-orange-400" />,
    title: "Verified Chefs",
    description:
      "All chefs are carefully vetted and verified to ensure quality service.",
  },
  {
    icon: <FileText className="h-6 w-6 text-orange-400" />,
    title: "Service Documentation",
    description:
      "Access and manage your booking history, chef notes, and personalized recommendations.",
  },
];

// JSON data for testimonials
export const testimonials = [
  {
    initials: "SP",
    name: "Sarah P.",
    role: "Customer",
    quote:
      "The video consultation feature saved me so much time. I was able to get culinary advice and menu planning help without leaving home.",
  },
  {
    initials: "CR",
    name: "Chef Robert M.",
    role: "Executive Chef",
    quote:
      "This platform has transformed my workflow. I can reach more clients and deliver timely services without the constraints of a physical kitchen.",
  },
  {
    initials: "JT",
    name: "James T.",
    role: "Customer",
    quote:
      "The credit system is so convenient. I purchased a package for my family, and we've been able to book specialist chefs whenever needed.",
  },
];

// Valid chef specialties (must match the database value used for chef profiles)
export const SPECIALTIES = [
  "Butter Chicken",
  "Biryani",
  "Masala Dosa",
  "Paneer Tikka",
  "Chole Bhature",
  "Rogan Josh",
  "Palak Paneer",
  "Vada Pav",
  "Pani Puri",
  "Idli Sambar",
  "Tandoori Chicken",
  "Dal Makhani",
  "Aloo Paratha",
  "Samosa",
  "Gulab Jamun",
  "Chicken Tikka",
  "Pav Bhaji",
  "Seekh Kebab",
  "Pesarattu",
  "Dhokla",
];

// JSON data for credit system benefits
export const creditBenefits = [
  "Each consultation requires <strong class='text-orange-400'>2 credits</strong> regardless of duration",
  "Credits <strong class='text-orange-400'>never expire</strong> - use them whenever you need",
  "Monthly subscriptions give you <strong class='text-orange-400'>fresh credits every month</strong>",
  "Cancel or change your subscription <strong class='text-orange-400'>anytime</strong> without penalties",
];