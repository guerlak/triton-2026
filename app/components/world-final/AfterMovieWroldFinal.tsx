import RedLine from "../../ui/RedLine";

export default function AfterMovie({
  youtubeSrc,
  language,
}: {
  youtubeSrc: string;
  language: string;
}) {
  const src = youtubeSrc ? youtubeSrc : "HRkcLP078Hs";

  return (
    <section className="relative">
      <RedLine isAbsolute={false} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-20">
        <h2 className="text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 text-center text-triton-red">
          {language === "pt-BR"
            ? "Transformando o paraíso no seu campo de prova"
            : "RELIVE THE 2025 TRITON FINAL. DREAM OF 2027"}
        </h2>
        <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase text-white leading-tight mb-4 sm:mb-6 text-center">
          {language === "pt-BR"
            ? "Uma jornada inesquecível"
            : "An unforgettable journey"}
        </h3>
        <div className="max-w-4xl mx-auto text-center text-gray-400 text-xs sm:text-base md:text-lg leading-relaxed space-y-4">
          <p>
            The inaugural TRITON World Series Finals took place in 2025 in
            Portimão, Algarve, Portugal. Held in the TRITON 3 format. Now two years later, the TRITON World Finals are heading to the United Kingdom—bigger and stronger than ever. With the series now
            spanning three continents, more athletes than ever are set to go
            head-to-head in an even fiercer battle for the title.
          </p>
          <p className="text-white/90 font-semibold">
            Relive the best moments from our first-ever World Finals!
          </p>
        </div>
        <div className="relative rounded-2xl sm:rounded-4xl overflow-hidden shadow-[0_0_50px_rgba(223,31,38,0.2)] border border-white/10 group mt-6 sm:mt-10 md:mt-12">
          <div className="aspect-video w-full">
            <iframe
              className="w-full h-full"
              src={src}
              title="Triton Mangaratiba"
              loading="lazy"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="absolute inset-0 pointer-events-none border-12 border-black/20 rounded-4xl"></div>
        </div>
      </div>

      <RedLine isAbsolute={false} />
    </section>
  );
}
