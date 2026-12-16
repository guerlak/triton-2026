import LocationsSection from "@/app/components/event/LocationsSection";
import CountdownSectionEvent from "@/app/components/event/CountDownSectionEvent";
import EventNavBar from "@/app/components/event/EventNavBar";
import ScheduleSection from "@/app/components/event/ScheduleSection";
import Testimonials from "@/app/components/Testimonials";
import NewsletterSection from "@/app/components/NewsletterSection";
import ShopSection from "@/app/components/ShopSection";
import HeroEvent from "@/app/components/event/HeroEvent";
import { getEventData } from "@/services/EventService";
import { notFound } from "next/navigation";
import InfoSectionTriton1 from "@/app/components/event/InfoSectionTriton1";
import FormatsSectionTriton1 from "@/app/components/event/FormatsSectionTriton1";
import PartnersSectionEvent from "@/app/components/event/PartnersSectionEvent";
import AfterMovie from "@/app/components/AfterMovie";
import { Metadata } from "next";
import ExtraEvent from "@/app/components/event/ExtraEvent";
import { getServerLanguage } from "@/services/language";
import { applyEventTranslation } from "@/services/eventTranslations";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getEventData(slug);

  if (!data) {
    return { title: "Triton Event" };
  }

  return {
    title: `${data.title} | Triton`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getEventData(slug);

  if (!data) {
    notFound();
  }

  const isPtEvent = data.language === "pt-BR";
  const language = isPtEvent
    ? await getServerLanguage(data.language)
    : data.language;
  const localizedData = applyEventTranslation(data, language);

  return (
    <>
      <EventNavBar
        language={language}
        registerLink={localizedData.registrationLink}
        isRegistrationClosed={
          localizedData.registrationStatus === "Closed" ||
          localizedData.registrationStatus === "Hold"
        }
        showLanguageSwitch={isPtEvent}
      />
      <main className="text-white bg-black/90">
        <HeroEvent data={localizedData.hero} />
        <CountdownSectionEvent data={{ ...localizedData, language }} />
        <InfoSectionTriton1
          eventFormat={localizedData.eventFormat}
          language={language}
        />
        <FormatsSectionTriton1
          formats={localizedData.formats}
          language={language}
        />
        {localizedData.extraEvent && (
          <ExtraEvent {...localizedData.extraEvent} />
        )}
        <ScheduleSection
          schedule={localizedData.schedule}
          language={language}
        />
        <LocationsSection
          locations={localizedData.locations}
          language={language}
        />
        {localizedData.afterMovie && (
          <AfterMovie
            youtubeSrc={localizedData.afterMovie.youtubeSrc}
            language={language}
          />
        )}
        {localizedData.testimonial && (
          <Testimonials
            testimonials={localizedData.testimonial.testimonials}
            youtubeSrc={localizedData.testimonial.youtubeSrc}
            language={language}
          />
        )}
        <ShopSection language={language} />
        <NewsletterSection language={language} />
        {localizedData.partners && (
          <PartnersSectionEvent partners={localizedData.partners} />
        )}
      </main>
    </>
  );
}
