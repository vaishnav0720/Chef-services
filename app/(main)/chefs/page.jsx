import Link from "next/link";
import Image from "next/image";
import { INDIAN_STATES } from "@/lib/india";

const makeImage = (prompt) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=landscape_4_3`;

export default function ChefsPage() {
  const cards = [
    {
      title: "All Chefs",
      href: "/chefs/All",
      prompt:
        "A group of professional Indian chefs in white chef uniforms cooking together in a modern kitchen, warm lighting, photorealistic, high detail",
    },
    ...INDIAN_STATES.map((state) => ({
      title: state,
      href: `/chefs/${encodeURIComponent(state)}`,
      prompt: `Top-down photo of an iconic traditional food platter from ${state}, India, regional ${state} cuisine, vibrant colors, festive, warm natural light, appetizing, high detail`,
    })),
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Find Your Chef by State
        </h1>
        <p className="text-muted-foreground text-lg">
          Browse chefs by Indian state or view all available chefs
        </p>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-foreground">
        Browse by state
      </h2>
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <Link
            key={card.title}
            href={card.href}
            className="group relative block h-48 overflow-hidden rounded-xl border border-orange-900/40"
          >
            <Image
              src={makeImage(card.prompt)}
              alt={card.title}
              fill
              priority={index === 0}
              unoptimized
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-lg font-semibold text-white">{card.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
