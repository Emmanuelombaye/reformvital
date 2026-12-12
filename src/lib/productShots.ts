import fs from "fs";
import path from "path";

/**
 * Photo slots for product pages (server only: checks which files exist).
 *
 * Drop files into public/images/products/ — any of .webp .jpg .jpeg .png:
 *   {key}-hero.*            2400×2000  studio product photo (gallery slide 1)
 *   people/{key}/points.*   1200×1600  portrait, next to the 3 numbered points
 *   people/{key}/story.*    2400×1200  wide banner
 *   people/{key}/cta.*      1200×1500  next to "How it works"
 *
 * A missing file falls back to the category photo, then to existing site photos.
 * Prompts for every slot: docs/IMAGE_PROMPTS.md
 */

const EXT = ["webp", "jpg", "jpeg", "png"];
const PUBLIC_DIR = path.join(process.cwd(), "public");

/** Product key from the VCO name, e.g. "Tadalafil 10mg (60 Caps)" → "tadalafil". */
const KEYS: [RegExp, string][] = [
  [/semaglutide/i, "semaglutide"],
  [/tirzepatide/i, "tirzepatide"],
  [/bpc/i, "bpc-157"],
  [/nad/i, "nad"],
  [/glutathione/i, "glutathione"],
  [/testosterone/i, "testosterone"],
  [/enclomiphene/i, "enclomiphene"],
  [/sildenafil/i, "sildenafil"],
  [/tadalafil/i, "tadalafil"],
  [/finasteride/i, "finasteride"],
  [/tretinoin/i, "tretinoin"],
];

export function shotKey(name: string): string | null {
  return KEYS.find(([re]) => re.test(name))?.[1] ?? null;
}

/** Category key used for shared photos: public/images/products/people/{category}/ */
export function categoryKey(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function find(dir: string, name: string): string | undefined {
  for (const ext of EXT) {
    const rel = path.posix.join("images", dir, `${name}.${ext}`);
    if (fs.existsSync(path.join(PUBLIC_DIR, rel))) return `/${rel}`;
  }
  return undefined;
}

export type PeopleSlot = "points" | "story" | "cta";

/** Existing site photos used until real ones are added, per category. */
const FALLBACK: Record<string, Record<PeopleSlot, string>> = {
  "weight-management": {
    points: "/images/weight_loss_glp1.webp",
    story: "/images/ai_coach_walk.webp",
    cta: "/images/member-nutrition.webp",
  },
  "hormone-optimization": {
    points: "/images/why-personalized.webp",
    story: "/images/portal-performance.webp",
    cta: "/images/lifestyle-morning.webp",
  },
  "peptides-and-longevity": {
    points: "/images/member-clinical.webp",
    story: "/images/about-longevity.webp",
    cta: "/images/lifestyle-mindfulness.webp",
  },
  "sexual-wellness": {
    points: "/images/lifestyle-morning.webp",
    story: "/images/lifestyle-toast.webp",
    cta: "/images/story-habits.webp",
  },
  "hair-loss": {
    points: "/images/story-habits.webp",
    story: "/images/membership-hero.webp",
    cta: "/images/why-personalized.webp",
  },
  dermatology: {
    points: "/images/member-renew.webp",
    story: "/images/about-longevity.webp",
    cta: "/images/start-wellness.webp",
  },
};

const DEFAULT: Record<PeopleSlot, string> = {
  points: "/images/how-step-physician.webp",
  story: "/images/ai_coach_walk.webp",
  cta: "/images/how-step-consult.webp",
};

export function peopleShot(name: string, category: string, slot: PeopleSlot): string {
  const key = shotKey(name);
  const cat = categoryKey(category);
  return (
    (key ? find(`products/people/${key}`, slot) : undefined) ??
    find(`products/people/${cat}`, slot) ??
    FALLBACK[cat]?.[slot] ??
    DEFAULT[slot]
  );
}

/** Real studio photo for the gallery, if one has been added. */
export function studioShot(name: string): string | undefined {
  const key = shotKey(name);
  return key ? find("products", `${key}-hero`) : undefined;
}
