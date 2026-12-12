"use client";

import { useMemo, useState } from "react";
import type { Therapy } from "@/lib/vco/catalog";
import ProductCard from "./ProductCard";
import s from "./home.module.css";

const ORDER = [
  "Weight Management",
  "Hormone Optimization",
  "Peptides & Longevity",
  "Sexual Wellness",
  "Hair Loss",
  "Dermatology",
];

const rank = (c: string) => {
  const i = ORDER.indexOf(c);
  return i === -1 ? ORDER.length : i;
};

export default function ProductShelf({ therapies }: { therapies: Therapy[] }) {
  const [active, setActive] = useState<string>("All");

  const sorted = useMemo(
    () => [...therapies].sort((a, b) => rank(a.category) - rank(b.category)),
    [therapies],
  );
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of sorted) counts.set(t.category, (counts.get(t.category) ?? 0) + 1);
    return [...counts.entries()];
  }, [sorted]);

  const shown = active === "All" ? sorted : sorted.filter((t) => t.category === active);
  const featuredSlug = sorted.find((t) => t.category === "Weight Management" && /tirz/i.test(t.name))?.slug;

  if (!therapies.length) return null;

  return (
    <section className={s.section} id="services">
      <div className={s.wrap}>
        <div className={s.headRow}>
          <div>
            <span className={s.eyebrow}>Treatments</span>
            <h2 className={s.h2}>
              Prescribed online. <em>Shipped to your door.</em>
            </h2>
          </div>
          <p className={s.lede}>
            Every treatment starts with a licensed provider review. One clear price, no surprise fees.
          </p>
        </div>

        <div className={s.chips} role="tablist" aria-label="Filter treatments">
          {[["All", sorted.length] as [string, number], ...categories].map(([cat, n]) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              className={`${s.chip} ${active === cat ? s.chipOn : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
              <span className={s.chipCount}>{n}</span>
            </button>
          ))}
        </div>

        <div className={s.grid}>
          {shown.map((t) => (
            <ProductCard key={t.slug} therapy={t} featured={t.slug === featuredSlug} />
          ))}
        </div>

        <div className={s.shelfFoot}>
          <a href="/treatments" className={`${s.btn} ${s.btnGhost}`}>
            See all treatments <span className={s.arrow}>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
