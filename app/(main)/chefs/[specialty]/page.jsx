import Link from "next/link";
import Image from "next/image";
import { getVerifiedChefs, getChefsByState } from "@/actions/chefs-listing";
import { INDIAN_STATES } from "@/lib/india";
import { DoctorCard } from "./components/chef-card";

const makeImage = (prompt) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=landscape_16_9`;

export default async function SpecialtyPage({ params }) {
  const { specialty } = await params;
  const rawTitle = decodeURIComponent(specialty || "");
  const isAll = rawTitle.trim().toLowerCase() === "all";

  const stateName = INDIAN_STATES.find(
    (state) => state.toLowerCase() === rawTitle.trim().toLowerCase()
  );

  const { chefs } =
    isAll || !stateName
      ? await getVerifiedChefs()
      : await getChefsByState(stateName);

  const chefList = chefs || [];
  const title = isAll || !stateName ? "All Chefs" : stateName;

  const banner = makeImage(
    isAll || !stateName
      ? "A group of professional Indian chefs in white chef uniforms cooking together in a modern kitchen, warm lighting, photorealistic, high detail"
      : `Top-down photo of an iconic traditional food platter from ${stateName}, India, regional ${stateName} cuisine, vibrant colors, festive, warm natural light, appetizing, high detail`
  );

  return (
    <div className="px-4 md:px-8 py-6">
      <Link
        href="/chefs"
        className="inline-block mb-6 text-sm text-orange-400 hover:text-orange-300"
      >
        ← Back to Chefs
      </Link>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {isAll || !stateName
          ? "All verified chefs on the platform."
          : `Verified chefs available in ${stateName}.`}
      </p>

      <Image
        src={banner}
        alt={title}
        width={1200}
        height={675}
        priority
        unoptimized
        className="mt-6 h-auto w-full max-w-4xl rounded-xl border border-orange-900/40 object-cover"
      />

      <section className="mt-10">
        {chefList.length === 0 ? (
          <p className="mt-4 text-muted-foreground">
            No verified chefs are available here yet. Please check back soon.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chefList.map((chef) => (
              <DoctorCard key={chef.id} doctor={chef} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
