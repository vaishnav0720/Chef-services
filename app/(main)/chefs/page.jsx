"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const Card = React.memo(({ card, index, hovered, setHovered }) => (
  <div
    onMouseEnter={() => setHovered(index)}
    onMouseLeave={() => setHovered(null)}
    className={cn(
      "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out",
      hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
    )}
  >
    <img
      src={card.src}
      alt={card.title}
      className="absolute inset-0 w-full h-full object-cover"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={(e) => {
        if (e.currentTarget.src !== "/banner.png") {
          e.currentTarget.src = "/banner.png";
        }
      }}
    />
    <div
      className={cn(
        "absolute inset-0 bg-black/40 flex items-end py-6 px-4 transition-opacity duration-300",
        hovered === index ? "opacity-100" : "opacity-70"
      )}
    >
      <div className="space-y-1">
        <div className="text-xl md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
          {card.title}
        </div>
        {card.description && (
          <p className="text-xs md:text-sm text-neutral-200/90 line-clamp-2">
            {card.description}
          </p>
        )}
      </div>
    </div>
  </div>
));

Card.displayName = "Card";

export function FocusCards({ cards }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Link
          key={card.title}
          href={`/chefs/${encodeURIComponent(card.title)}`}
          className="block"
        >
          <Card
            card={card}
            index={index}
            hovered={hovered}
            setHovered={setHovered}
          />
        </Link>
      ))}
    </div>
  );
}

export default function ChefsPage() {
  const specialOccasions = [
    {
      title: "Birthday party",
      src: "/occasions/birthday-party.svg",
      description: "Fun, festive bites and signature cakes for all ages.",
    },
    {
      title: "Anniversary",
      src: "/occasions/anniversary.svg",
      description: "Romantic, bespoke menus for intimate evenings.",
    },
    {
      title: "Housewarming",
      src: "/occasions/housewarming.svg",
      description: "Comfort classics and sharing platters for new beginnings.",
    },
    {
      title: "Festival",
      src: "/occasions/festival.svg",
      description: "Seasonal specialties to celebrate cultural traditions.",
    },
    {
      title: "Corporate",
      src: "/occasions/corporate.svg",
      description: "Professional service with refined, crowd-pleasing menus.",
    },
    {
      title: "Engagement",
      src: "/occasions/engagement.svg",
      description: "Elegant pre-wedding celebrations with curated menus.",
    },
    {
      title: "Shadi ka Ghar",
      src: "/occasions/shadi-ka-ghar.svg",
      description: "Traditional wedding-style spreads for home ceremonies.",
    },
    {
      title: "Bachelor Party",
      src: "/occasions/bachelor-party.svg",
      description: "Bold flavors and hearty plates for a fun night.",
    },
    {
      title: "Baby Shower",
      src: "/occasions/baby-shower.svg",
      description: "Delicate treats and light bites for joyful gatherings.",
    },
  ];

  return (
    <>
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Find Your Chef</h1>
        <p className="text-muted-foreground text-lg">
          Browse by chef Special Occasions or view all available chefs
        </p>
      </div>
           <div className="mb-6">
              <FocusCards cards={specialOccasions} />
      </div>
    </>
  );
}
