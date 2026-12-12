import Navbar from "@/components/Navbar";
import FAQAccordion from "@/components/FAQAccordion";
import ScriptfulCompliance from "@/components/ScriptfulCompliance";
import Footer from "@/components/Footer";
import ProductShelf from "@/components/rugiet/ProductShelf";
import {
  HomeHero,
  TrustTicker,
  Goals,
  Steps,
  Coach,
  Tiers,
  Academy,
  Closing,
} from "@/components/rugiet/HomeSections";
import s from "@/components/rugiet/home.module.css";
import { getCatalogSafe } from "@/lib/vco/catalog";

export default async function HomePage() {
  const therapies = await getCatalogSafe();
  const featured =
    therapies.find((t) => /tirz/i.test(t.name)) ?? therapies.find((t) => t.category === "Weight Management");

  return (
    <>
      <Navbar />
      <main className={s.page}>
        <HomeHero featured={featured} />
        <TrustTicker />
        <ProductShelf therapies={therapies} />
        <Goals />
        <Steps />
        <Coach />
        <Tiers />
        <Academy />
        <FAQAccordion homeTeaser />
        <ScriptfulCompliance />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
