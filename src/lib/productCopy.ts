/**
 * Marketing and safety copy for product pages, by VCO category.
 * Name, price, image, strength and intake link always come from VCO.
 * No dosing instructions anywhere: those come from the prescribing clinician only.
 */

export type ProductCopy = {
  headline: string;
  points: { title: string; body: string }[];
  about: string[];
  safety: string[];
  faqs: { q: string; a: string }[];
};

const COMMON_FAQS = [
  {
    q: "Does buying mean I will be prescribed?",
    a: "No. A licensed clinician reviews your health assessment and decides whether treatment is medically appropriate. If you are not approved, our refund policy applies.",
  },
  {
    q: "Is shipping included?",
    a: "Standard shipping from a licensed U.S. pharmacy is included once a prescription is approved. Expedited shipping and lab work are not included unless stated.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. Message your care team in the patient portal or email admin@reformvital.com and we will walk you through timing and safe discontinuation.",
  },
];

const COMPOUNDED =
  "This product may be compounded. Compounded medicines are not FDA-approved and are prepared by a licensed pharmacy only where clinically and legally appropriate.";

const GENERAL_SAFETY =
  "This is a short summary, not a complete list. Tell your clinician about every medication and supplement you take. For a medical emergency, call 911.";

const BY_CATEGORY: Record<string, ProductCopy> = {
  "Weight Management": {
    headline: "Weight care built around you, not a one-size plan.",
    points: [
      { title: "Reviewed by a licensed provider", body: "A U.S. clinician reviews your history and goals and decides whether a GLP-1 program is right for you." },
      { title: "Works with your appetite", body: "GLP-1 medicines act on the pathways that control hunger and fullness, so healthy habits feel easier to keep." },
      { title: "Support between visits", body: "Follow-ups, dose adjustments by your provider, and a 24/7 AI coach for protein, hydration and habits." },
    ],
    about: [
      "This is a clinician-guided weight-management program. You complete checkout and a secure health assessment, and a licensed clinician then decides whether treatment is appropriate.",
      COMPOUNDED,
    ],
    safety: [
      "Common side effects of GLP-1 medicines include nausea, vomiting, diarrhoea, constipation and stomach discomfort, especially early on.",
      "Serious risks described for this class include pancreatitis, gallbladder problems and dehydration-related kidney injury. Not for anyone with a personal or family history of medullary thyroid cancer or MEN 2.",
      "Not for use during pregnancy or breastfeeding. Seek care right away for severe stomach pain, persistent vomiting or signs of an allergic reaction.",
      GENERAL_SAFETY,
    ],
    faqs: COMMON_FAQS,
  },
  "Hormone Optimization": {
    headline: "Feel like yourself again, with labs and a real provider.",
    points: [
      { title: "Lab-guided decisions", body: "Your provider looks at your symptoms and lab results before recommending any hormone treatment." },
      { title: "Personal to your levels", body: "Treatment is set and adjusted by your clinician, never by a one-size protocol." },
      { title: "Monitored over time", body: "Regular follow-ups and lab reviews keep your plan safe and on track." },
    ],
    about: [
      "Hormone optimization at Reform Vital starts with a health assessment and lab review. A licensed clinician decides whether treatment is appropriate and how it is monitored.",
      COMPOUNDED,
    ],
    safety: [
      "Hormone treatments need ongoing monitoring, which may include blood counts, hormone levels and other labs your clinician orders.",
      "Tell your clinician about heart disease, blood clots, prostate or breast cancer history, sleep apnea and any plans to have children.",
      GENERAL_SAFETY,
    ],
    faqs: COMMON_FAQS,
  },
  "Peptides & Longevity": {
    headline: "Recover better. Age on your terms.",
    points: [
      { title: "Clinician-selected", body: "A licensed provider decides whether a peptide or longevity therapy fits your goals and history." },
      { title: "Part of a bigger plan", body: "Sleep, nutrition, training and recovery habits matter as much as the therapy itself." },
      { title: "Tracked in your portal", body: "Log energy, sleep and recovery, and review progress with your care team and AI coach." },
    ],
    about: [
      "Peptide and longevity therapies are offered only after a licensed clinician reviews your health assessment and decides they are appropriate.",
      COMPOUNDED,
      "Some of these therapies have limited human research. Your clinician will explain what is and is not known before you start.",
    ],
    safety: [
      "Injection-site redness, swelling or discomfort can occur. Stop and contact your care team if you notice signs of infection or an allergic reaction.",
      "Not for use during pregnancy or breastfeeding unless your clinician approves it.",
      GENERAL_SAFETY,
    ],
    faqs: COMMON_FAQS,
  },
  "Sexual Wellness": {
    headline: "Confidence, prescribed privately.",
    points: [
      { title: "Discreet from start to finish", body: "Online assessment, private provider review and plain packaging delivered to your door." },
      { title: "Proven medicines", body: "Prescription treatments with long track records, chosen by your clinician for you." },
      { title: "Ongoing support", body: "Message your care team any time to adjust your plan." },
    ],
    about: [
      "Sexual wellness treatments are prescribed only after a licensed clinician reviews your health assessment and decides they are appropriate.",
    ],
    safety: [
      "Never take these medicines with nitrates (such as nitroglycerin) or certain other blood-pressure medicines: the combination can cause a dangerous drop in blood pressure.",
      "Common side effects include headache, flushing, indigestion and nasal congestion. Seek urgent care for an erection lasting more than 4 hours or sudden vision or hearing loss.",
      GENERAL_SAFETY,
    ],
    faqs: COMMON_FAQS,
  },
  "Hair Loss": {
    headline: "Keep the hair you have. Start early.",
    points: [
      { title: "Provider-reviewed", body: "A licensed clinician checks your history and photos before prescribing." },
      { title: "Works with consistency", body: "Hair treatments take months to show results, so we keep you on track." },
      { title: "Delivered on schedule", body: "Refills ship from a licensed U.S. pharmacy, no clinic visits needed." },
    ],
    about: [
      "Hair-loss treatment is prescribed only after a licensed clinician reviews your health assessment and decides it is appropriate.",
    ],
    safety: [
      "Possible side effects include changes in libido, erection or ejaculation, and mood changes. Tell your clinician if you notice any of these.",
      "Women who are or may become pregnant should not handle crushed or broken tablets.",
      GENERAL_SAFETY,
    ],
    faqs: COMMON_FAQS,
  },
  Dermatology: {
    headline: "Clearer, smoother skin, prescribed for you.",
    points: [
      { title: "Prescription strength", body: "Clinician-prescribed retinoid care, stronger than over-the-counter options." },
      { title: "Matched to your skin", body: "Your provider reviews your skin goals and history before prescribing." },
      { title: "Guidance as you adjust", body: "Early dryness is common. Your care team helps you through it." },
    ],
    about: [
      "Prescription skincare is offered only after a licensed clinician reviews your health assessment and decides it is appropriate.",
    ],
    safety: [
      "Dryness, peeling, redness and sun sensitivity are common. Use daily sunscreen and avoid waxing treated skin.",
      "Not for use during pregnancy. Tell your clinician if you are pregnant or planning to be.",
      GENERAL_SAFETY,
    ],
    faqs: COMMON_FAQS,
  },
};

const FALLBACK: ProductCopy = BY_CATEGORY["Peptides & Longevity"];

export function copyFor(category: string): ProductCopy {
  return BY_CATEGORY[category] ?? FALLBACK;
}
