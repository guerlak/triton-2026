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

export const dynamic = "force-dynamic";

export default async function Page() {
  const [events, posts] = await Promise.all([
    getAllEvents(),
    getPublishedPostsFromApi(),
  ]);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-triton-red selection:text-white">
      <Navbar events={events} />
      <main>
        <Hero />
        <WorldStatsSection />
        <TritonExperienceCards />
        <CountdownSection events={events} />
        {/* <WorldFinalsBanner /> */}
        <RankingSection />
        <BlogSection posts={posts.slice(0, 3)} />
        <Testimonials language='en' />
        <CalendarSection events={events} />
        <ShopSection language='en' />
        <NewsletterSection language='en' />
        <PartnersSection />
        <CommunitySection />
      </main>
    </div>
  );
}
