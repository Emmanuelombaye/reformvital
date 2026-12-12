"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./pdp.module.css";

export type Slide = { src: string; alt: string; fit: "cover" | "contain"; bg?: string };

/** Swipeable product gallery with dots + thumbnails. */
export default function ProductGallery({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
    setIndex(i);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <div className={s.gallery}>
      <div className={s.track} ref={track} onScroll={onScroll}>
        {slides.map((sl, i) => (
          <div key={sl.src} className={s.slide} style={{ background: sl.bg }}>
            <Image
              src={sl.src}
              alt={sl.alt}
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              quality={75}
              fetchPriority={i === 0 ? "high" : undefined}
              className={sl.fit === "contain" ? s.contain : s.cover}
            />
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className={s.thumbs}>
          {slides.map((sl, i) => (
            <button
              key={sl.src}
              type="button"
              className={`${s.thumb} ${i === index ? s.thumbOn : ""}`}
              style={{ background: sl.bg }}
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1}`}
            >
              <Image src={sl.src} alt="" fill sizes="72px" quality={60} className={sl.fit === "contain" ? s.contain : s.cover} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
