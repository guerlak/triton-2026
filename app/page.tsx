import { Suspense } from "react";
import Navbar from "./components/Navbar";
import CalendarSection from "./components/CalendarSection";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import CommunitySection from "./components/ComunitySection";
import CountdownSection, {
  CountdownEventItem,
} from "./components/CountDownSection";
import ShopSection from "./components/ShopSection";
import NewsletterSection from "./components/NewsletterSection";
import TritonExperienceCards from "./components/TritonCardsSection";
import WorldStatsSection from "./components/WorldStatsSection";
import RankingSection from "./components/RankingSection";
import PartnersSection from "./components/PartnersSection";
import BlogSection from "./components/BlogSection";
import { getAllEvents } from "@/services/EventService";
import { getPublishedPostsFromApi } from "@/services/blogService";
import { getServerLanguage } from "@/services/language";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [language, events, posts] = await Promise.all([
    getServerLanguage("en"),
    getAllEvents(),
    getPublishedPostsFromApi(),
  ]);

  const isLiveEventOn = events.some((event) => Boolean(event.isEventOn));

  const countdownEvents: CountdownEventItem[] = events
    .filter((event) => event.status === "Confirmed")
    .sort((a, b) => (a.targetDate || "").localeCompare(b.targetDate || ""))
    .map((event) => ({
      id: event.id,
      title:
        event.subtitle ||
        (event.eventFormat === "triton3" ? "TRITON 3" : "TRITON 1"),
      slug: event.slug,
      subtitle: event.title.toUpperCase(),
      location: event.venue || event.location,
      date: event.fullDateText,
      targetDate: event.targetDate,
      href: `/events/${event.eventFormat}/${event.slug}`,
      registerUrl: event.registrationLink,
      isOnLive: Boolean(event.athleteArea?.liveResultsUrl),
      liveResultsUrl: event.athleteArea?.liveResultsUrl,
    }));

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-triton-red selection:text-white">
      <Navbar isLiveEventOn={isLiveEventOn} language={language} />
      <main>
        <Hero language={language} />
        <WorldStatsSection language={language} />
        <TritonExperienceCards language={language} />
        <CountdownSection events={countdownEvents} language={language} />
        {/* <WorldFinalsBanner /> */}
        <Suspense
          fallback={
            <section
              id="ranking"
              className="py-8 sm:py-14 bg-neutral-950 min-h-[500px]"
            />
          }
        >
          <RankingSection language={language} />
        </Suspense>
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
