import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WorkGrid from "@/components/WorkGrid";
import Research from "@/components/Research";
import Creative from "@/components/Creative";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";
import { siteContent } from "@/content/site";

export default function Home() {
  const roles = siteContent.hero.thumbnails.map((t) => t.caption);

  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <Hero />
      <div className="mt-16">
        <Marquee items={roles} />
      </div>
      <WorkGrid />
      <Research />
      <Creative />
      <Quote />
      <Footer />
    </main>
  );
}
