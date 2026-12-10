import FormatsSection from "@/app/components/event/FormatsSection";
import LocationsSection from "@/app/components/event/LocationsSection";
import CountdownSectionEvent from "@/app/components/event/CountDownSectionEvent";
import EventNavBar from "@/app/components/event/EventNavBar";
import InfoSection from "@/app/components/event/InfoSection";
import ScheduleSection from "@/app/components/event/ScheduleSection";
import Testimonials from "@/app/components/Testimonials";
import NewsletterSection from "@/app/components/NewsletterSection";
import ShopSection from "@/app/components/ShopSection";
import HeroEvent from "@/app/components/event/HeroEvent";
import { getEventData } from "@/services/EventService";
import { notFound } from "next/navigation";
import PartnersSectionEvent from "@/app/components/event/PartnersSectionEvent";
import AfterMovie from "@/app/components/AfterMovie";
import { Metadata } from "next";
import ExtraEvent from "@/app/components/event/ExtraEvent";
import { getServerLanguage } from "@/services/language";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getEventData(slug);

  if (!data) {
    return {
      title: "Triton Event",
    };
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
  const language = isPtEvent ? await getServerLanguage(data.language) : data.language;

  return (
    <>
      <EventNavBar
        language={language}
        registerLink={data.registrationLink}
        isRegistrationClosed={data.registrationStatus === "Closed" || data.registrationStatus === "Hold"}
        showLanguageSwitch={isPtEvent}
      />
      <main className="text-white bg-black/90">
        <HeroEvent data={data.hero} />
        <CountdownSectionEvent data={{ ...data, language }} />
        <InfoSection
          info={data.info}
          scoring={data.scoring}
          eventFormat={data.eventFormat}
          language={language}
        />
        <FormatsSection formats={data.formats} language={language} />
        {data.extraEvent && <ExtraEvent {...data.extraEvent} />}
        <ScheduleSection schedule={data.schedule} language={language} />
        <LocationsSection locations={data.locations} language={language} />
        {data.afterMovie && (
          <AfterMovie
            youtubeSrc={data.afterMovie.youtubeSrc}
            language={language}
          />
        )}
        <Testimonials
          language={language}
          testimonials={data.testimonial?.testimonials}
        />
        <ShopSection language={language} />
        <NewsletterSection language={language} />
        {data.partners && <PartnersSectionEvent partners={data.partners} />}
      </main>
    </>
  );
}
