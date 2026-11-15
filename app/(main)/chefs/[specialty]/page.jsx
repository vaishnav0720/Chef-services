export default function SpecialtyPage({ params }) {
  const rawTitle = decodeURIComponent(params.specialty || "");
  const key = rawTitle.trim().toLowerCase();

  const OCCASION_IMAGES = {
    "birthday party": "https://images.unsplash.com/photo-1519741347685-5821ea4b4b33?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    anniversary: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    housewarming: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    festival: "https://images.unsplash.com/photo-1473093226795-183be2f4d291?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    corporate: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    engagement: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    "shadi ka ghar": "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    "bachelor party": "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
    "baby shower": "https://images.unsplash.com/photo-1511353189987-68d6005f1f64?auto=format&fit=crop&w=1200&h=800&q=80&fm=png",
  };

  const src = OCCASION_IMAGES[key] || `https://placehold.co/1200x800/png?text=${encodeURIComponent(rawTitle || "Occasion")}`;

  return (
    <div className="px-6 md:px-8 lg:px-10 py-10">
      <a href="/chefs" className="inline-block mb-6 text-sm text-emerald-600 hover:text-emerald-700">← Back to Chefs</a>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-emerald-900">{rawTitle}</h1>
      <p className="mt-2 text-emerald-700">Curated menus and services tailored for your {rawTitle.toLowerCase()}.</p>
      <div className="mt-8">
        <img
          src={src}
          alt={rawTitle}
          className="w-full max-w-4xl rounded-xl border border-emerald-200 shadow-sm"
        />
      </div>
    </div>
  );
}
