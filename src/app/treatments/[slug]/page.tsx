import type { Metadata } from "next";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard, { tintFor } from "@/components/rugiet/ProductCard";
import ProductGallery, { type Slide } from "@/components/rugiet/ProductGallery";
import home from "@/components/rugiet/home.module.css";
import s from "@/components/rugiet/pdp.module.css";
import { findLegacyTherapy, findTherapy, getCatalog, type Therapy } from "@/lib/vco/catalog";
import { copyFor } from "@/lib/productCopy";
import { peopleShot, studioShot } from "@/lib/productShots";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    return (await getCatalog()).map((t) => ({ slug: t.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const therapy = findTherapy(await getCatalog(), slug);
  if (!therapy) return {};
  return {
    title: therapy.seo.title,
    description: therapy.seo.description ?? undefined,
    alternates: { canonical: `/treatments/${therapy.slug}` },
    openGraph: {
      title: therapy.seo.title,
      description: therapy.seo.description ?? undefined,
      images: therapy.seo.image ? [therapy.seo.image] : [],
    },
  };
}

function priceParts(t: Therapy) {
  if (t.price == null) return { amount: "", per: "" };
  const amount = Number.isInteger(t.price) ? `$${t.price}` : `$${t.price.toFixed(2)}`;
  const per = t.priceLabel.replace(amount, "").trim() || "/mo";
  return { amount, per };
}

function slidesFor(t: Therapy): Slide[] {
  const slides: Slide[] = [];
  const studio = studioShot(t.name);
  if (studio) slides.push({ src: studio, alt: `${t.name} by Reform Vital`, fit: "cover" });
  if (t.imageUrl) slides.push({ src: t.imageUrl, alt: t.name, fit: "contain", bg: tintFor(t.category) });
  return slides;
}

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ICONS = [
  "M9 12l2 2 4-4M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z", // shield
  "M8 3h8v4H8zM6 7h12v14H6zM9 12h6M9 16h4", // clipboard
  "M3 7h11v10H3zM14 10h4l3 3v4h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z", // truck
];

export default async function TreatmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const list = await getCatalog();
  const therapy = findTherapy(list, slug);

  if (!therapy) {
    // Old local addresses (e.g. /treatments/semaglutide) go to the product's real page.
    const legacy = findLegacyTherapy(list, slug);
    if (legacy) permanentRedirect(`/treatments/${legacy.slug}`);
    notFound(); // not sold any more: no page, never another drug
  }

  const t = therapy;
  const copy = copyFor(t.category);
  const { amount, per } = priceParts(t);
  const start = t.intakeUrl || "/start";
  const slides = slidesFor(t);
  const related = [
    ...list.filter((x) => x.slug !== t.slug && x.category === t.category),
    ...list.filter((x) => x.slug !== t.slug && x.category !== t.category),
  ].slice(0, 4);
  const pills = [t.concentration, t.form, "Rx only", t.requiresVideoConsult ? "Video visit" : ""].filter(Boolean);

  const tiles = [
    { title: "Licensed provider review", text: "A U.S. clinician reviews your assessment before any prescription." },
    { title: "One clear price", text: `${amount} ${per}. Provider review and standard shipping included.` },
    { title: t.form || "As prescribed", text: t.concentration || "Strength is set by your clinician." },
    { title: "AI coach + portal", text: "24/7 habit coaching, progress tracking and secure messaging." },
  ];

  const steps = [
    ["Complete your health assessment", "Check out, then answer a secure medical questionnaire. It takes about five minutes."],
    ["Licensed provider review", "A clinician reviews your history and decides whether this treatment is right for you."],
    ["Ships if approved", "Your prescription ships from a licensed U.S. pharmacy. If you are not approved, our refund policy applies."],
  ];

  return (
    <>
      <Navbar />
      <main className={`${home.page} ${s.padBottom}`}>
        {/* Gallery + buy box */}
        <section className={s.top}>
          <div className={home.wrap}>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <a href="/">Home</a> / <a href="/treatments">Treatments</a> / <span>{t.category}</span>
            </nav>
            <div className={s.topGrid}>
              {slides.length > 0 ? (
                <ProductGallery slides={slides} />
              ) : (
                <div className={s.slide} style={{ borderRadius: 28 }} />
              )}

              <aside className={s.buy}>
                <span className={s.buyCat}>{t.category}</span>
                <h1 className={s.buyName}>{t.name}</h1>
                <div className={s.buyMeta}>
                  {pills.map((p) => (
                    <span key={p} className={s.pill}>
                      {p}
                    </span>
                  ))}
                </div>
                {(t.desc || t.description) && <p className={s.buyTag}>{t.desc || t.description}</p>}
                <ul className={s.incl}>
                  {["Online licensed-provider review", "Secure intake & care messaging", "Ships from a licensed U.S. pharmacy"].map(
                    (item, i) => (
                      <li key={item}>
                        <span className={s.inclIcon}>
                          <Icon d={ICONS[i]} />
                        </span>
                        {item}
                      </li>
                    ),
                  )}
                </ul>
                <div className={s.priceRow}>
                  <span className={s.bigPrice}>{amount}</span>
                  <span className={s.per}>{per}</span>
                </div>
                <p className={s.priceNote}>All-inclusive program price</p>
                <a href={start} className={`${home.btn} ${home.btnPrimary} ${s.buyBtn}`}>
                  Get started <span className={home.arrow}>→</span>
                </a>
                <p className={s.fine}>
                  Prescription required. A licensed clinician reviews your intake and may decline treatment. Buying does
                  not guarantee a prescription. {t.clinicalNote}
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* Headline + 3 points + portrait */}
        <section className={home.section}>
          <div className={`${home.wrap} ${s.pointsGrid}`}>
            <div>
              <h2 className={home.h2} style={{ maxWidth: "18ch" }}>
                {copy.headline}
              </h2>
              <ol className={s.points}>
                {copy.points.map((p, i) => (
                  <li key={p.title}>
                    <span className={s.pointNum}>0{i + 1}</span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className={s.portrait}>
              <Image src={peopleShot(t.name, t.category, "points")} alt="" fill sizes="(max-width: 900px) 100vw, 400px" quality={75} />
            </div>
          </div>
        </section>

        {/* Wide story photo */}
        <section className={home.wrap}>
          <div className={s.story}>
            <Image src={peopleShot(t.name, t.category, "story")} alt="" fill sizes="(max-width: 1280px) 100vw, 1200px" quality={75} />
          </div>
        </section>

        {/* What's included */}
        <section className={home.section}>
          <div className={home.wrap}>
            <div className={home.cream} style={{ borderRadius: 28, padding: "clamp(1.5rem, 4vw, 3rem)" }}>
              <h2 className={home.h2} style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)" }}>
                What&apos;s included
              </h2>
              <ul className={s.tiles}>
                {tiles.map((tile) => (
                  <li key={tile.title}>
                    <h3>{tile.title}</h3>
                    <p>{tile.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How it works + CTA photo */}
        <section className={home.section} style={{ paddingTop: 0 }}>
          <div className={`${home.wrap} ${s.howGrid}`}>
            <div>
              <span className={home.eyebrow}>How it works</span>
              <h2 className={home.h2} style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)" }}>
                From assessment to your door.
              </h2>
              <ol className={s.how}>
                {steps.map(([title, body], i) => (
                  <li key={title}>
                    <span className={s.howNum}>0{i + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className={home.heroCtas}>
                <a href={start} className={`${home.btn} ${home.btnDark}`}>
                  Get started — {amount} <span className={home.arrow}>→</span>
                </a>
              </div>
            </div>
            <div className={s.ctaImg}>
              <Image src={peopleShot(t.name, t.category, "cta")} alt="" fill sizes="(max-width: 900px) 100vw, 600px" quality={75} />
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className={`${home.section} ${home.cream}`}>
            <div className={home.wrap}>
              <h2 className={home.h2} style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)" }}>
                You may also like
              </h2>
              <div className={s.related}>
                {related.map((r) => (
                  <ProductCard key={r.slug} therapy={r} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* About, safety, FAQ */}
        <section className={home.section}>
          <div className={`${home.wrap}`}>
            <div className={s.prose}>
              <h2>About this treatment</h2>
              {(t.description ? [t.description, ...copy.about] : copy.about).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <h2>Important safety information</h2>
              <ul>
                {copy.safety.map((item) => (
                  <li key={item.slice(0, 40)}>{item}</li>
                ))}
              </ul>
              <p>
                <strong>Prescription required. Licensed-provider review required. Not everyone qualifies.</strong>
              </p>
              <h2>Frequently asked questions</h2>
              <div className={s.faq}>
                {copy.faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mobile sticky buy bar */}
        <div className={s.bar}>
          <div>
            <div className={s.barName}>{t.name}</div>
            <div className={s.barPrice}>
              {amount} {per}
            </div>
          </div>
          <a href={start} className={`${home.btn} ${home.btnPrimary} ${s.barBtn}`}>
            Get started
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
