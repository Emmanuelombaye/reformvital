import Image from "next/image";
import type { CSSProperties } from "react";
import type { Therapy } from "@/lib/vco/catalog";
import s from "./home.module.css";

/** Soft card colours per VCO category; product shots blend onto them. */
const TINTS: Record<string, string> = {
  "Weight Management": "#E1EEEF",
  "Peptides & Longevity": "#ECE8F6",
  "Hormone Optimization": "#E4EAF4",
  "Sexual Wellness": "#F6E8E4",
  "Hair Loss": "#EFEAE1",
  Dermatology: "#F4ECE4",
};

export function tintFor(category: string): string {
  return TINTS[category] ?? "#EEF2F3";
}

/** "Finasteride Tablets 1 mg - 90 tablets" → "Finasteride Tablets 1 mg" */
function shortName(name: string): string {
  return name.split(" - ")[0].replace(/\s*\(.*?\)\s*/g, " ").trim();
}

function priceParts(t: Therapy): { amount: string; unit: string } {
  if (t.price == null) return { amount: "", unit: "" };
  const amount = Number.isInteger(t.price) ? `$${t.price}` : `$${t.price.toFixed(2)}`;
  const label = t.priceLabel.replace(amount, "").trim();
  if (label === "/mo") return { amount, unit: "per month" };
  return { amount, unit: label.replace(/^\/\s*/, "") || "per fill" };
}

export default function ProductCard({ therapy, featured = false }: { therapy: Therapy; featured?: boolean }) {
  const { amount, unit } = priceParts(therapy);
  const href = `/treatments/${therapy.slug}`;
  const start = therapy.intakeUrl || "/start";
  const meta = [therapy.concentration, therapy.form].filter(Boolean).join(" · ");
  const name = shortName(therapy.name);

  return (
    <article className={s.card}>
      <a
        href={href}
        className={s.cardStage}
        style={{ "--tint": tintFor(therapy.category) } as CSSProperties}
        aria-label={`View ${name}`}
      >
        <span className={s.cardBadges}>
          <span className={s.badge}>Rx</span>
          {featured && <span className={`${s.badge} ${s.badgeDark}`}>Most chosen</span>}
        </span>
        {therapy.imageUrl && (
          <Image
            src={therapy.imageUrl}
            alt={`${name} by Reform Vital`}
            fill
            sizes="(max-width: 767px) 78vw, (max-width: 1100px) 31vw, 300px"
            quality={75}
          />
        )}
      </a>
      <div className={s.cardBody}>
        <span className={s.cardCat}>{therapy.category}</span>
        <a href={href} className={s.cardName}>
          {name}
        </a>
        {meta && <p className={s.cardMeta}>{meta}</p>}
        <div className={s.cardFoot}>
          <div>
            <div className={s.price}>{amount}</div>
            {unit && <span className={s.priceUnit}>{unit}</span>}
          </div>
          <a href={start} className={`${s.btn} ${s.btnDark} ${s.cardBtn}`}>
            Get started
          </a>
        </div>
      </div>
    </article>
  );
}
