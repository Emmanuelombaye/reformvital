import Image from "next/image";
import { brandConfig } from "@/brand.config";
import type { Therapy } from "@/lib/vco/catalog";
import { tintFor } from "./ProductCard";
import s from "./home.module.css";

const Arrow = () => <span className={s.arrow}>→</span>;

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Spark = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
  </svg>
);

/* ── Hero ── */
export function HomeHero({ featured }: { featured?: Therapy }) {
  return (
    <section className={s.hero}>
      <div className={`${s.heroMedia} ${s.heroDesktop}`}>
        <Image
          src="/images/hero-commercial-wide.webp"
          alt="Reform Vital member on a video visit with a licensed physician"
          fill
          sizes="100vw"
          quality={75}
          fetchPriority="high"
        />
      </div>
      <div className={`${s.heroMedia} ${s.heroMobile}`}>
        <Image
          src="/images/hero-commercial-mobile.webp"
          alt="Reform Vital member after a morning workout"
          fill
          sizes="100vw"
          quality={70}
          fetchPriority="high"
        />
      </div>
      <div className={s.heroShade} aria-hidden />

      <div className={`${s.wrap} ${s.heroInner}`}>
        <div>
          <h1 className={s.heroTitle}>
            Your health.
            <br />
            <span>Optimized</span> for life.
          </h1>
          <p className={s.heroSub}>
            Physician-guided weight loss, hormones, recovery and longevity — with a 24/7 AI coach that keeps you on
            track between visits.
          </p>
          <div className={s.heroCtas}>
            <a href="/start" className={`${s.btn} ${s.btnPrimary}`}>
              Start My Health Assessment <Arrow />
            </a>
            <a href="/how-it-works" className={`${s.btn} ${s.btnGhost}`}>
              Learn How It Works
            </a>
          </div>
          <p className={s.heroNote}>Licensed U.S. providers · Prescribed only if appropriate · Ships from licensed pharmacies</p>
        </div>

        {featured && (
          <a href={`/treatments/${featured.slug}`} className={s.heroCard}>
            <div className={s.heroCardStage} style={{ background: tintFor(featured.category) }}>
              <span className={s.heroCardTag}>Most chosen</span>
              {featured.imageUrl && (
                <Image src={featured.imageUrl} alt={featured.name} fill sizes="340px" quality={75} />
              )}
            </div>
            <div className={s.heroCardBody}>
              <div>
                <div className={s.heroCardName}>{featured.name}</div>
                <div className={s.heroCardMeta}>Once weekly · {featured.category}</div>
              </div>
              {featured.price != null && (
                <div className={s.heroCardPrice}>
                  ${featured.price}
                  <small>/mo</small>
                </div>
              )}
            </div>
          </a>
        )}
      </div>
    </section>
  );
}

/* ── Trust ticker ── */
const TRUST = [
  "HIPAA secure",
  "Licensed medical providers",
  "Personalized treatment plans",
  "U.S. licensed pharmacy partner",
  "Ongoing provider support",
  "Secure online consultations",
];

export function TrustTicker() {
  const items = [...TRUST, ...TRUST];
  return (
    <div className={s.ticker} aria-label="Why members trust Reform Vital">
      <div className={s.tickerTrack}>
        {items.map((t, i) => (
          <span className={s.tickerItem} key={i} aria-hidden={i >= TRUST.length}>
            <Spark /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Goals ── */
const GOALS = [
  { title: "Lose weight", sub: "Semaglutide & Tirzepatide programs", img: "/images/weight_loss_glp1.webp", wide: true },
  { title: "Optimize hormones", sub: "Testosterone & Enclomiphene", img: "/images/why-personalized.webp", wide: true },
  { title: "Recover & age well", sub: "BPC-157, NAD+, Glutathione", img: "/images/lifestyle-mindfulness.webp" },
  { title: "Sexual wellness", sub: "Sildenafil & Tadalafil", img: "/images/lifestyle-toast.webp" },
  { title: "Hair & skin", sub: "Finasteride & Tretinoin", img: "/images/lifestyle-morning.webp" },
];

export function Goals() {
  return (
    <section className={`${s.section} ${s.cream}`}>
      <div className={s.wrap}>
        <div className={s.headRow}>
          <div>
            <span className={s.eyebrow}>Programs</span>
            <h2 className={s.h2}>
              What do you want to <em>feel better</em> about?
            </h2>
          </div>
          <a href="/treatments" className={`${s.btn} ${s.btnDark}`}>
            Explore programs <Arrow />
          </a>
        </div>
        <div className={s.goals}>
          {GOALS.map((g) => (
            <a key={g.title} href="/treatments" className={`${s.goal} ${g.wide ? s.goalWide : ""}`}>
              <Image
                src={g.img}
                alt=""
                fill
                sizes={g.wide ? "(max-width: 900px) 100vw, 620px" : "(max-width: 900px) 100vw, 410px"}
                quality={70}
              />
              <span className={s.goalText}>
                <span>
                  <span className={s.goalTitle}>{g.title}</span>
                  <span className={s.goalSub} style={{ display: "block" }}>
                    {g.sub}
                  </span>
                </span>
                <span className={s.goalArrow} aria-hidden>
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How it works ── */
const STEPS = [
  { title: "Complete your health assessment", desc: "A short, secure online questionnaire about your history and goals.", img: "/images/how-step-consult.webp" },
  { title: "Meet your provider", desc: "A licensed U.S. clinician reviews your answers and decides if treatment is right for you.", img: "/images/how-step-physician.webp" },
  { title: "Get your personalized plan", desc: "If prescribed, your medication ships from a licensed U.S. pharmacy.", img: "/images/how-step-delivery.webp" },
  { title: "Ongoing care & optimization", desc: "Follow-ups, dose adjustments, labs and your AI coach — all in one portal.", img: "/images/how-step-ongoing.webp" },
];

export function Steps() {
  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={s.headRow}>
          <div>
            <span className={s.eyebrow}>How it works</span>
            <h2 className={s.h2}>
              Four steps. <em>Zero waiting rooms.</em>
            </h2>
          </div>
          <a href="/how-it-works" className={`${s.btn} ${s.btnGhost}`}>
            See the full journey <Arrow />
          </a>
        </div>
        <div className={s.steps}>
          {STEPS.map((st, i) => (
            <div className={s.step} key={st.title}>
              <div className={s.stepImg}>
                <Image src={st.img} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 300px" quality={70} />
                <span className={s.stepNum}>{i + 1}</span>
              </div>
              <div className={s.stepBody}>
                <h3 className={s.stepTitle}>{st.title}</h3>
                <p className={s.stepDesc}>{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── AI coach ── */
export function Coach() {
  const { aiCoach } = brandConfig;
  return (
    <section className={`${s.section} ${s.coach}`} id="ai-coach">
      <div className={`${s.wrap} ${s.coachGrid}`}>
        <div>
          <span className={s.eyebrow}>Reform AI Coach</span>
          <h2 className={s.h2}>
            A coach in your pocket. <em>24/7.</em>
          </h2>
          <p className={s.lede}>
            Your AI health coach checks in, tracks your progress and answers questions between provider visits — so
            you never feel on your own.
          </p>
          <div className={s.coachFeats}>
            {aiCoach.features.map((f) => (
              <div className={s.coachFeat} key={f.title}>
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </div>
            ))}
          </div>
          <div className={s.heroCtas}>
            <a href="/start" className={`${s.btn} ${s.btnPrimary}`}>
              Get my coach <Arrow />
            </a>
          </div>
          <p className={s.coachNote}>
            The AI coach supports habits and education. It does not diagnose conditions or replace your provider&apos;s
            recommendations.
          </p>
        </div>

        <div className={s.coachVisual}>
          <Image src="/images/ai_coach_walk.webp" alt="Reform Vital members out on a morning walk" fill sizes="(max-width: 900px) 100vw, 600px" quality={70} />
          <div className={s.chat} aria-hidden>
            <div className={s.chatHead}>
              <span className={s.chatDot}>AI</span> Reform Coach
              <span className={s.chatLive}>● Online</span>
            </div>
            <div className={s.bubbles}>
              <div className={`${s.bubble} ${s.bubbleAi}`}>Morning! You hit your protein goal 5 days this week 🔥</div>
              <div className={`${s.bubble} ${s.bubbleMe}`}>Feeling less hungry at night now.</div>
              <div className={`${s.bubble} ${s.bubbleAi}`}>That&apos;s a great sign. Want a quick high-protein dinner idea?</div>
            </div>
            <div className={s.stats}>
              <div className={s.stat}>
                <b>−8.4 lb</b>
                <small>Since start</small>
              </div>
              <div className={s.stat}>
                <b>92%</b>
                <small>Habits hit</small>
              </div>
              <div className={s.stat}>
                <b>7h 40m</b>
                <small>Avg sleep</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Memberships ── */
export function Tiers() {
  return (
    <section className={`${s.section} ${s.cream}`}>
      <div className={s.wrap}>
        <div className={s.headRow}>
          <div>
            <span className={s.eyebrow}>Membership</span>
            <h2 className={s.h2}>
              Care that keeps <em>going.</em>
            </h2>
          </div>
          <p className={s.lede}>
            Secure messaging, follow-ups, lab reviews, treatment adjustments and progress tracking — included.
          </p>
        </div>
        <div className={s.tiers}>
          {brandConfig.memberships.map((m) => (
            <div key={m.id} className={`${s.tier} ${m.highlight ? s.tierHot : ""}`}>
              <span className={s.tierBadge}>{m.badge}</span>
              <h3 className={s.tierName}>{m.name}</h3>
              <p className={s.tierDesc}>{m.desc}</p>
              <ul className={s.tierList}>
                {m.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="/memberships" className={`${s.btn} ${m.highlight ? s.btnPrimary : s.btnDark} ${s.tierBtn}`}>
                {m.ctaText} <Arrow />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Health Academy ── */
const ARTICLES = [
  { tag: "Weight", title: "What to expect in your first 90 days on a GLP-1", img: "/images/resource-glp1.webp", href: "/resources/category/weight" },
  { tag: "Hormones", title: "Hormone optimization 101", img: "/images/resource-hormones.webp", href: "/resources/category/hormones" },
  { tag: "Longevity", title: "NAD+ and cellular energy, explained simply", img: "/images/resource-longevity.webp", href: "/resources/category/longevity" },
];

export function Academy() {
  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={s.headRow}>
          <div>
            <span className={s.eyebrow}>Health Academy</span>
            <h2 className={s.h2}>
              Learn first. <em>Then decide.</em>
            </h2>
          </div>
          <a href="/resources" className={`${s.btn} ${s.btnGhost}`}>
            Visit the Academy <Arrow />
          </a>
        </div>
        <div className={s.articles}>
          {ARTICLES.map((a) => (
            <a key={a.title} href={a.href} className={s.article}>
              <div className={s.articleImg}>
                <Image src={a.img} alt="" fill sizes="(max-width: 900px) 100vw, 410px" quality={70} />
              </div>
              <div className={s.articleTag}>{a.tag}</div>
              <h3 className={s.articleTitle}>{a.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Closing CTA ── */
export function Closing() {
  return (
    <section className={s.section} style={{ paddingTop: 0 }}>
      <div className={s.wrap}>
        <div className={s.closing}>
          <Image src="/images/about-longevity.webp" alt="" fill sizes="(max-width: 1280px) 100vw, 1200px" quality={70} />
          <div className={s.closingInner}>
            <h2 className={s.h2}>Ready to take the next step?</h2>
            <p className={s.lede}>A five-minute assessment is all it takes to see if treatment is right for you.</p>
            <div className={s.heroCtas}>
              <a href="/start" className={`${s.btn} ${s.btnPrimary}`}>
                Start My Health Assessment <Arrow />
              </a>
              <a href="/start" className={`${s.btn} ${s.btnLight}`}>
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
