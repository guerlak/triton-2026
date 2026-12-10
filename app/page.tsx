import Navbar from "./components/Navbar";
import CalendarSection from "./components/CalendarSection";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import CommunitySection from "./components/ComunitySection";
import CountdownSection from "./components/CountDownSection";
import ShopSection from "./components/ShopSection";
import NewsletterSection from "./components/NewsletterSection";
import TritonExperienceCards from "./components/TritonCardsSection";
import WorldStatsSection from "./components/WorldStatsSection";
import RankingSection from "./components/RankingSection";
import PartnersSection from "./components/PartnersSection";
import WorldFinalsBanner from "./components/WorldFinalsBanner";
import BlogSection from "./components/BlogSection";
import { getAllEvents } from "@/services/EventService";
import { getPublishedPostsFromApi } from "@/services/blogService";
import { getServerLanguage } from "@/services/language";

export const dynamic = "force-dynamic";

export default async function Page() {
  const language = await getServerLanguage("en");
  const [events, posts] = await Promise.all([
    getAllEvents(),
    getPublishedPostsFromApi(),
  ]);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-triton-red selection:text-white">
      <Navbar events={events} language={language} />
      <main>
        <Hero language={language} />
        <WorldStatsSection language={language} />
        <TritonExperienceCards language={language} />
        <CountdownSection events={events} language={language} />
        {/* <WorldFinalsBanner /> */}
        <RankingSection language={language} />
        <BlogSection posts={posts.slice(0, 3)} language={language} />
        <Testimonials language={language} />
        <CalendarSection events={events} language={language} />
        <ShopSection language={language} />
        <NewsletterSection language={language} />
        <PartnersSection language={language} />
        <CommunitySection language={language} />
      </main>
    </div>
  );
}
