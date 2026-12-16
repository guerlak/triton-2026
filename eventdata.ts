import { Stat, TestimonialProps } from "@/types";

// Types for Event Data
export interface EventHero {
  backgroundImage: StaticImageData | string;
  logoImage: StaticImageData | string;
}

export interface POI {
  icon: string;
  title: string;
  desc: string;
}

export interface LogisticItem {
  icon: string;
  title: string;
  detail: string;
  sub: string;
  color: string;
}

export interface ResortInfo {
  image: StaticImageData | string;
  title: string;
  description: string;
  benefits: string[];
  buttonText: string;
  whatsappLink: string;
}

export interface ScheduleEvent {
  time?: string;
  title: string;
  description?: string;
  location?: string;
  isCutoff?: boolean;
  details?: { label: string; value: string }[];
}

export interface ScheduleDay {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  events: ScheduleEvent[];
}
export interface EventFormatDetail {
  day: string;
  date: string;
  startTime: string;
  image?: StaticImageData | StaticImport | string | null | undefined;
  video?: string | null | undefined;
  title: string;
  description: string;
  distances: { label: string; val: string; p: number }[];
  stravaIds?: { sprint: string; middle: string; long: string };
  stravaId?: string;
  details?: string[];
  extraDescription?: string;
}

export interface AthleteArea {
  liveResultsUrl?: string;
  raceGuideLink?: string;
  startListApiUrl?: string;
  mediaPictureUrl?: string;
  videoBriefingUrl?: string;
  liveResultsApiUrl?: string;
  topFiveApiUrl?: string;
  clubRankingAPIUrl?: string;
}

export interface EventData {
  id: string;
  slug: string;
  language: "pt-BR" | "en";
  eventFormat: "triton1" | "triton3";
  title: string;
  subtitle: string;
  location: string;
  venue: string;
  dateText: string;
  fullDateText: string;
  targetDate: string;
  hero: EventHero;
  athleteArea?: AthleteArea;
  registrationLink: string;
  isEventOn?: boolean;
  isPublished?: boolean;
  translations?: {
    en?: {
      title?: string;
      subtitle?: string;
      location?: string;
      venue?: string;
      dateText?: string;
      fullDateText?: string;
      formats?: {
        swim?: Partial<
          Pick<
            EventFormatDetail,
            "day" | "date" | "title" | "description" | "details"
          >
        >;
        bike?: Partial<
          Pick<
            EventFormatDetail,
            "day" | "date" | "title" | "description" | "details"
          >
        >;
        run?: Partial<
          Pick<
            EventFormatDetail,
            "day" | "date" | "title" | "description" | "details"
          >
        >;
      };
      schedule?: {
        title?: string;
        subtitle?: string;
        importantNote?: string;
        days?: Array<{
          date?: string;
          title?: string;
          subtitle?: string;
          events?: Array<{
            title?: string;
            description?: string;
            location?: string;
          }>;
        }>;
      };
      locations?: {
        description?: string;
        experience?: {
          pois?: Array<{ title?: string; desc?: string }>;
        };
        logistics?: Array<{ title?: string; detail?: string; sub?: string }>;
        resort?: {
          title?: string;
          description?: string;
          benefits?: string[];
          buttonText?: string;
        };
      };
    };
  };
  registrationStatus?: "Open" | "Closed" | "Hold";
  country: string;
  flag: string;
  status: "Confirmed" | "Planned" | "Completed";
  year: number;
  extraEvent?: {
    imageSrc: string;
    imageAlt: string;
    title: string;
    subtitle: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    badge: string;
  };
  info?: {
    title: string;
    subtitle: string;
    description: string;
  };
  scoring?: {
    title: string;
    description: string;
  };
  schedule: {
    title: string;
    subtitle: string;
    days: ScheduleDay[];
    importantNote: string;
  };
  formats: {
    swim: EventFormatDetail;
    bike: EventFormatDetail;
    run: EventFormatDetail;
    distanceTable: Array<{
      name: string;
      swim: string;
      bike: string;
      run: string;
    }>;
    disableMixMatch?: boolean;
  };
  locations: {
    description: string;
    experience: {
      image: StaticImageData | string;
      pois: POI[];
    };
    logistics: LogisticItem[];
    resort: ResortInfo;
  };
  testimonial?: {
    testimonials: TestimonialProps[];
    youtubeSrc: string;
  };
  partners?: Array<{
    name: string;
    logo: StaticImageData | string;
    url: string;
  }>;
  afterMovie?: {
    youtubeSrc: string;
  };
}

interface PastEvent {
  eventFormat: string;
  name: string;
  year: number;
  slug: string;
  startList: string;
  results: string;
}

// Data Imports
import heroImg from "@/public/images/triton-fotos-prova-bike.jpeg";
import logoHero from "@/public/images/logo_triton3_branco_h.png";
import fotoResort from "@/public/images/foto-portobelo-ampla.jpeg";
import touristCoast from "@/public/images/mangaratiba-coast.png";
import bikePic from "@/public/images/eventos/rio/foto-bike-rio26.jpg";
import swimPic from "@/public/images/triton-fotos-prova-swim.jpeg";
import runPic from "@/public/images/triton-fotos-prova-run.jpeg";
import { StaticImageData } from "next/image";

//imports SALVADOR
import heroImgSalvador from "@/public/images/eventos/salvador-2027/hero-salvador.jpeg";
import logoSalvador from "@/public/images/eventos/salvador-2027/logo-salvador.png";
import bikePicSalvador from "@/public/images/eventos/salvador-2027/bike-salvador.jpeg";
import runPicSalvador from "@/public/images/eventos/salvador-2027/run-salvador.jpeg";
import salvadorExperienceImage from "@/public/images/eventos/salvador-2027/salvador-experience.jpeg";
import fotoResortSalvador from "@/public/images/eventos/salvador-2027/salvador-hotel.jpeg";

//imports LISBOA 2026
import heroImgLisboa from "@/public/images/eventos/lisboa-2026/hero-lisboa.jpeg";
import logoLisboa from "@/public/images/eventos/lisboa-2026/triton-lisboa-logo.png";
import bikePicLisboa from "@/public/images/eventos/lisboa-2026/bike-lisboa.jpeg";
import runPicLisboa from "@/public/images/eventos/lisboa-2026/run-lisboa.jpeg";
import swimPicLisboa from "@/public/images/eventos/lisboa-2026/swim-lisboa.jpeg";
import lisboaExperienceImage from "@/public/images/eventos/lisboa-2026/lisboa-experience.jpeg";
import fotoResortLisboa from "@/public/images/eventos/lisboa-2026/hotel-lisboa.jpeg";

//imports qdong
import heroImgQidong from "@/public/images/eventos/qidong/triton1-qidong-hero.jpeg";
import logoQidong from "@/public/images/eventos/qidong/logo-qidong.png";
import qidongHotel from "@/public/images/eventos/qidong/evergrande-hotel.jpeg";
import landScapeQidong from "@/public/images/eventos/qidong/landscape-qidong.jpeg";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

//imports LISBOA 2027
import heroImgLisboa27 from "@/public/images/eventos/lisboa-2027/hero-lisboa27.jpg";

//imports RIO 2027
import heroImgRio27 from "@/public/images/eventos/rio-2027/hero-triton-rio27.jpg";
import logoRio27 from "@/public/images/eventos/rio-2027/logo-triton-rio27.png";
import swimPicRio27 from "@/public/images/eventos/rio-2027/swim-pic-rio27.jpg";
//import bikePicRio27 from "@/public/images/eventos/rio-2027/bike-pic-rio27.jpeg"
//import runPicRio27 from "@/public/images/eventos/rio-2027/run-pic-rio27.jpeg"
import experiencePic from "@/public/images/eventos/rio-2027/landscape-rio27.jpg";
import hotelRio27 from "@/public/images/eventos/rio-2027/hotel-rio27.jpg";

//imports CHINA SHIJIAZUANG 2027
import heroImgShijiazhuang27 from "@/public/images/eventos/shijiazhuang-2027/hero-shijiazhuang27.jpg";
import logoShijiazhuang27 from "@/public/images/eventos/shijiazhuang-2027/logo-shijiazhuang27.png";
import swimShijiazhuang27 from "@/public/images/eventos/shijiazhuang-2027/swim-shijiazhuang27.jpg";
import bikeShijiazhuang27 from "@/public/images/eventos/shijiazhuang-2027/bike-shijiazhuang27.jpg";
import runShijiazhuang27 from "@/public/images/eventos/shijiazhuang-2027/run-shijiazhuang27.jpg";
import poisShijiazhuang27 from "@/public/images/eventos/shijiazhuang-2027/pois-shijiazhuang27.jpg";

//imports WOrld Finals 27
import heroImgWorldFinals27 from "@/public/images/eventos/world-final-2027/hero.jpg";
import poisWorldFinals27 from "@/public/images/eventos/world-final-2027/finals-location.jpeg";

export const EVENT_DATA_MAP: Record<string, EventData> = {
  "salvador-2026": {
    id: "salvador-2026",
    slug: "salvador-2026",
    eventFormat: "triton1",
    title: "Salvador",
    subtitle: "TRITON 1",
    location: "Piatã, Bahia",
    venue: "Piatã, Salvador, Bahia",
    country: "Brazil",
    flag: "🇧🇷",
    status: "Completed",
    year: 2026,
    dateText: "ABR 12",
    fullDateText: "12 de Abril, 2026",
    targetDate: "2026-06-22T08:00:00",
    language: "pt-BR",
    registrationLink:
      "https://www.ticketsports.com.br/e/triton-1-salvador-86852",
    athleteArea: {
      startListApiUrl:
        "https://api.raceresult.com/371805/RQDKNSO0GU02BW4IF4X1G7AF12S073FW",
      liveResultsUrl: "https://resultscui.active.com/events/TRITONSALVADOR2026",
    },
    hero: {
      backgroundImage: heroImgSalvador, // Placeholder
      logoImage: logoSalvador,
    },
    info: {
      title: "The Ultimate Challenge in Bahia",
      subtitle: "Race through History",
      description:
        "Experience the magic of Salvador, where history meets endurance. Our TRITON 1 format brings all the excitement into one epic day of racing along the beautiful Brazilian coast.",
    },
    scoring: {
      title: "SCORING IN THE HEART OF BRAZIL",
      description:
        "Compete for points in the global ranking while enjoying the unique energy of Salvador.",
    },
    locations: {
      description:
        "Planeje sua viagem e aproveite ao máximo sua jornada no TRITON. Localizada em um dos destinos mais vibrantes e históricos do Brasil, Salvador combina praias, cultura, gastronomia e energia única, tornando a experiência do TRITON ainda mais inesquecível.",
      experience: {
        image: salvadorExperienceImage,
        pois: [
          {
            icon: "Compass",
            title: "Pelourinho",
            desc: "The historic heart of Salvador, famous for its colorful colonial architecture and vibrant culture.",
          },
          {
            icon: "Utensils",
            title: "Bahian Cuisine",
            desc: "Try the famous Acarajé and Moqueca in the local markets.",
          },
          {
            icon: "Anchor",
            title: "Farol da Barra",
            desc: "One of Brazil's most iconic lighthouses, perfect for sunset views.",
          },
          {
            icon: "Palmtree",
            title: "Beach Culture",
            desc: "Enjoy the warm waters of Porto da Barra and Flamengo beaches.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "SSA Airport",
          detail: "25 km",
          sub: "~30min",
          color: "from-blue-500/20",
        },
        {
          icon: "Navigation",
          title: "City Center",
          detail: "5 km",
          sub: "~10min",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "Access",
          detail: "Litoral Norte",
          sub: "Scenic Drive",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "Location",
          detail: "Bahia Coast",
          sub: "Salvador",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: fotoResort, // Placeholder
        title: "Salvador Official Hotel",
        description:
          "Stay in the heart of the action with our partner hotels in Salvador, offering special rates for TRITON athletes.",
        benefits: [
          "Proximity to start",
          "Athlete Breakfast",
          "Late Checkout",
          "Bike Storage",
        ],
        buttonText: "Contact Reservations",
        whatsappLink: "https://api.whatsapp.com/send?phone=55...",
      },
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: swimPic,
        title: "Natação",
        description:
          "A natação acontece na praia de Placaford, a poucos metros da arena montada na praça de Piatã. A largada será em ondas, iniciando pelo SPRINT, seguido do MIDDLE e do LONG, com saída diretamente da areia. O percurso será delimitado por bóias e realizado em voltas: SPRINT — 1 volta MIDDLE — 2 voltas LONG — 3 voltas As distâncias MIDDLE e LONG contam com saídas australianas, adicionando ainda mais dinâmica à prova: MIDDLE — 1 saída LONG — 2 saídas Informações adicionais: Touca oficial obrigatória. Proibido usar equipamentos de auxílio (exceto óculos; wetsuit apenas se liberado). Wetsuit permitido se a água estiver  < 22ºC (quando liberado). Bóia de segurança permitida somente no ⚪ SPRINT (corda até 40 cm).",
        distances: [
          { label: "Sprint", val: "500m", p: 33 },
          { label: "Middle", val: "1000m", p: 66 },
          { label: "Long", val: "1500m", p: 100 },
        ],

        stravaIds: {
          sprint: "442206601619587448",
          middle: "3442186454436027514",
          long: "3442206601619587448",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: bikePic,
        title: "Ciclismo",
        description:
          "Saindo da área de transição, localizada a poucos metros da arena de prova, o triatleta seguirá em direção à Av. Orlando Gomes, passando pela Av. 29 de Março e realizando o retorno na Via Regional. O percurso será realizado em voltas: SPRINT — 1 volta MIDDLE — 2 voltas LONG — 3 voltas. Haverá um ponto de abastecimento na entrada da Av. Orlando Gomes. Nesse mesmo local, também estará disponível um ponto de apoio mecânico. Informações adicionais: Bikes permitidas: TT, speed ou MTB. Capacete duro e afivelado obrigatório sempre com a bike. Regra de vácuo: 12 m; 25s para ultrapassagem (infração = cartão azul). Proibido descartar lixo fora das áreas indicadas (cartão azul).",
        distances: [
          { label: "Sprint", val: "20km", p: 33 },
          { label: "Middle", val: "40km", p: 66 },
          { label: "Long", val: "60km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442190057377176544 ",
          middle: "3514206730520669716",
          long: "3514202065593315860",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: runPic,
        title: "Corrida",
        description:
          "Caracterizado por um percurso totalmente plano e 100% à beira-mar, pela orla da Praia de Piatã, o trajeto de corrida proporciona uma experiência dinâmica e com grande presença de público ao longo do caminho, permitindo que os atletas recebam apoio e torcida de perto durante toda a prova. Ao sair da área de transição, o triatleta seguirá em direção ao ponto de retorno, localizado na Av. Oceânica, após a 3ª ponte. Serão dois pontos de abastecimento, sendo um logo na saída da transição e outro a 500m antes do retorno.O percurso será realizado em voltas: SPRINT — 1 volta, MIDDLE — 2 voltas, LONG — 3 voltas. Com altimetria plana, esse é um percurso ideal para manter um ritmo forte e buscar velocidade nos quilômetros finais da prova. Informações adicionais: Número de peito obrigatório e visível na frente. Atletas masculinos: camiseta obrigatória (sem camiseta = desclassificação). Proibido fones/equipamentos de som (cartão amarelo e pode evoluir para desclassificação).",
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "15km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442184922483070074",
          middle: "3514202065593315860",
          long: "3514203195016413614",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "500m",
          bike: "20km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1000m",
          bike: "40km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1500m",
          bike: "60km",
          run: "15km",
        },
      ],
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "21 Ago",
          title: "Sexta-feira",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "12:00 – 15:00",
              title: "Entrega de Kits",
              location: "Sala Araras, Portobello Resort",
            },
            {
              time: "15:00",
              title: "Abertura Arena TRITON",
              location: "Portobello Resort",
            },
            {
              time: "15:15 – 15:30",
              title: "Concentração largada Natação",
              location: "Praia do Portobello Resort",
            },
            { time: "15:33", title: "Largada SPRINT" },
            { time: "15:36", title: "Largada MIDDLE" },
            { time: "15:39", title: "Largada LONG" },
            {
              isCutoff: true,
              title: "Tempos de Corte da Prova",
              details: [
                { label: "SPRINT", value: "40 min" },
                { label: "MIDDLE", value: "80 min" },
                { label: "LONG", value: "120 min" },
              ],
            },
            {
              time: "17:15 – 18:00",
              title: "Premiação Natação",
              location: "Portobello Resort",
            },
          ],
        },
        {
          id: "saturday",
          date: "22 Ago",
          title: "Sábado",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "06:00 – 07:30",
              title: "Entrega de kit do ciclismo",
              location: "Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              time: "06:30 – 07:45",
              title: "Concentração largada Ciclismo",
              location:
                "Serra do Piloto em frente ao Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              time: "08:00",
              title: "Largada Prova Ciclismo",
              location:
                "Serra do Piloto em frente ao Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Prova",
              details: [
                { label: "SPRINT", value: "2h" },
                { label: "MIDDLE", value: "4h" },
                { label: "LONG", value: "6h" },
              ],
            },
            {
              time: "08:30",
              title: "Abertura Arena TRITON",
              location: "Portobello Resort",
            },
            {
              time: "15:00 – 16:00",
              title: "Premiação Ciclismo",
              location: "Portobello Resort",
            },
          ],
        },
        {
          id: "sunday",
          date: "23 Ago",
          title: "Domingo",
          subtitle: "RACE DAY 3 - THE RUN",
          events: [
            {
              time: "06:00 – 06:45",
              title: "Entrega de kit corrida",
              location: "Sala Araras, Portobelo Resort",
            },
            {
              time: "07:00",
              title: "Largada Prova Corrida",
              location: "Portobello Resort",
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Prova",
              details: [
                { label: "SPRINT", value: "1h15" },
                { label: "MIDDLE", value: "2h30" },
                { label: "LONG", value: "3h45" },
              ],
            },
            {
              time: "10:50 – 11:50",
              title: "Premiação Corrida",
              location: "Portobello Resort",
            },
            {
              time: "12:00 – 13:00",
              title: "Premiação TRITON Geral",
              location: "Portobello Resort",
            },
            {
              time: "13:00 – 14:00",
              title: "Premiação TRITON Age Group",
              location: "Portobello Resort",
            },
          ],
        },
      ],
      importantNote:
        "Todos os horários estão sujeitos a alteração sem aviso prévio devido a circunstâncias imprevistas. Os horários e a ordem de largada também poderão ser ajustados. Recomendamos acompanhar a programação regularmente para se manter atualizado sobre possíveis mudanças de última hora.",
    },
    partners: [
      {
        name: "Prouder",
        logo: "/images/partners/prouder.png",
        url: "#",
      },
    ],
  },
  "rio-2026": {
    slug: "rio-2026",
    language: "pt-BR",
    id: "rio-2026",
    eventFormat: "triton3",
    title: "Rio de Janeiro",
    subtitle: "TRITON 3",
    location: "Portobello",
    venue: "Portobello, Rio de Janeiro",
    country: "Brazil",
    flag: "🇧🇷",
    status: "Completed",
    year: 2026,
    dateText: "AGO 21 . 22 . 23",
    fullDateText: "21, 22 e 23 de Agosto, 2026",
    targetDate: "2026-08-21T08:00:00",
    athleteArea: {
      liveResultsUrl: "https://www.eicrono.com.br/triton/index_triton3.html",
      raceGuideLink: "/docs/race-guide/guia_do_atleta_rio26.pdf",
      startListApiUrl:
        "https://api.raceresult.com/371805/2ZJGC6U06Z8RLDI16UWNEHNXGE39KYE0",
      mediaPictureUrl: "https://www.focoradical.com.br/grupos/triton-3-rj",
      videoBriefingUrl: "https://youtu.be/mx0aPdfgAUY?si=4UZPQTTX_dVuo_HB",
      topFiveApiUrl:
        "https://api.raceresult.com/371805/T21MVQLRLLDAAWR8G7QNWCPSHPE7WIED",
      liveResultsApiUrl:
        "https://api.raceresult.com/371805/9DMAJY5O7T7Z3ZUOVV0MOJGW5BFP5M9R",
    },
    registrationStatus: "Closed",
    hero: {
      backgroundImage: heroImg,
      logoImage: logoHero,
    },
    registrationLink:
      "https://www.ticketsports.com.br/e/triton-3-rio-de-janeiro-2026-74526",
    info: {
      title: "Um formato inovador",
      subtitle: "Permita-se viver esse desafio",
      description:
        "O TRITON 3 redefine o triathlon tradicional, oferecendo uma experiência surpreendente para quem topa o desafio. Em vez de concentrar as três modalidades em um único dia, cada uma se torna uma prova independente — ao longo de três dias consecutivos. Esse formato exige mais do que resistência. Ele desafia os atletas a performar no mais alto nível, dia após dia — onde consistência, resiliência e estratégia são levadas ao limite.",
    },
    scoring: {
      title: "Um sistema de pontuação inovador",
      description:
        "O TRITON adota um sistema de pontuação inovador, com peso igual para as três modalidades. No formato TRITON 3, vence o atleta que somar a menor pontuação ao longo dos três dias de competição. A lógica é simples: a colocação em cada prova corresponde diretamente aos pontos (quanto melhor a colocação, menor a pontuação). Esse modelo valoriza consistência e performance contínua nas três disciplinas. Além disso, a prova soma pontos para o ranking global do TRITON World Series e funciona como etapa classificatória para o Campeonato Mundial.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 Ago (sexta)",
        startTime: "15:30",
        image: swimPic,
        title: "Natação",
        description: `
            <p>A natação acontece na praia do <span class="highlight">Portobello Resort</span>, a poucos metros da arena montada no gramado. O mar abrigado costuma oferecer condições ideais, com boa visibilidade e pouca correnteza.</p><br>
            
            <p>A largada será em ondas, iniciando pelo <span class="highlight">SPRINT</span>, seguido do <span class="highlight">MIDDLE</span> e do <span class="highlight">LONG</span>, com saída diretamente da areia. O percurso será delimitado por boias e realizado em voltas.</p>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">
                <li><span class="highlight">SPRINT</span> — 1 volta</li>
                <li><span class="highlight">MIDDLE</span> — 2 voltas</li>
                <li><span class="highlight">LONG</span> — 3 voltas</li>
            </ul>
            <br>
          
            <p>As distâncias MIDDLE e LONG contam com saídas australianas, adicionando ainda mais dinâmica à prova:</p>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">
                <li><span class="highlight">MIDDLE</span> — 1 saída</li>
                <li><span class="highlight">LONG</span> — 2 saídas</li>
            </ul>
            <br>
            <div>
                Todos os atletas que concluírem a prova de natação receberão medalha de finisher, e os cinco primeiros colocados, masculino e feminino, de cada distância serão premiados.
            </div>
            `,
        distances: [
          { label: "Sprint", val: "1000m", p: 33 },
          { label: "Middle", val: "2000m", p: 66 },
          { label: "Long", val: "3000m", p: 100 },
        ],

        stravaIds: {
          sprint: "3489878661225659880",
          middle: "3514670048784968980",
          long: "3514676975046882124",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 Ago (sábado)",
        startTime: "08:00",
        image: bikePic,
        title: "Ciclismo",
        description: `
          <p>O percurso de ciclismo acontece na <span class="destaque">Serra do Piloto</span>.
          Localizada a aproximadamente 12 km do Resort Portobello, a prova tem início em frente ao <span class="destaque">Parque de Exposições de Mangaratiba (EXPO)</span>, onde os atletas contam com estacionamento seguro e estrutura de apoio antes da largada.</p>
          <br>
          <p><strong>Destaques do Percurso:</strong></p>
          <br>
          <ul style="list-style-type: disc; padding-left: 20px;">
          <li><strong>Primeiro Trecho:</strong> ~ 11 km de subida contínua, em um ritmo constante.</li>
          <li><strong>Da Base até Macundu:</strong> Após a escalada, o percurso segue por ~ 18 km até a região de Macundu, onde estará localizada uma base de suporte para os atletas.</li>
          <li><strong>Retorno SPRINT:</strong> ~ 4,5 km após Macundu.</li>
          <li><strong>AID STATION (MIDDLE e LONG):</strong> ~ 10 km após Macundu.</li>
          <li><strong>Retorno Rio Claro (MIDDLE e LONG):</strong> ~ 7,5 km após o AID STATION.</li>
          <li><strong>Chegada:</strong> ~ 3 km após Macundu, no sentido Mangaratiba.</li>
      </ul>
      <br>
        <strong>Notas Importantes:</strong>
        <br><br>
        <ul style="list-style-type: disc; padding-left: 20px;">
            <li><strong>Descida neutralizada:</strong> ~ 14 km.</li>
            <li><strong>Vácuo permitido</strong> (Draft Legal).</li>
            <li>Bicicletas de contrarrelógio (TT Bikes) e extensores de guidão (clip-on aerobars) <strong style="color: #c53030;">não são permitidos</strong>.</li>
        </ul>
        `,
        distances: [
          { label: "Sprint", val: "30km", p: 33 },
          { label: "Middle", val: "60km", p: 66 },
          { label: "Long", val: "90km", p: 100 },
        ],
        stravaIds: {
          sprint: "3522256534637037376",
          middle: "3522246706375714318",
          long: "3522246706371795470",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 Ago (domingo)",
        startTime: "08:00",
        image: runPic,
        title: "Corrida",
        description: `<p>O percurso de corrida tem largada e chegada na arena do evento, localizada no Portobello Resort. Todo o trajeto ocorre dentro do complexo do resort, oferecendo um cenário privilegiado e visualmente marcante.</p><br>
          <p class="highlight">O percurso é realizado em voltas: </p><br>
          <ul style="list-style-type: disc; padding-left: 20px;">
            <li><span class="highlight">SPRINT</span> — 1 volta</li>
            <li><span class="highlight">MIDDLE</span> — 2 voltas</li>
            <li><span class="highlight">LONG</span> — 3 voltas</li>
          </ul>
          <br>
            <p>Postos de hidratação estão disponíveis a cada 2,5km, atendendo os atletas nos dois sentidos.</p>
            <br>
            <div>
                Todos os atletas que concluírem a prova de corrida receberão medalha de finisher, e os cinco primeiros colocados, masculino e feminino, de cada distância serão premiados.
            </div>`,
        distances: [
          { label: "Sprint", val: "10km", p: 33 },
          { label: "Middle", val: "20km", p: 66 },
          { label: "Long", val: "30km", p: 100 },
        ],
        stravaIds: {
          sprint: "3519487411797267070",
          middle: "3522263920951085426",
          long: "3522260860951276352",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "750m",
          bike: "30km",
          run: "10km",
        },
        {
          name: "MIDDLE",
          swim: "1500m",
          bike: "60km",
          run: "20km",
        },
        {
          name: "LONG",
          swim: "2250m",
          bike: "90km",
          run: "30km",
        },
      ],
    },
    afterMovie: {
      youtubeSrc: "z7xHxVVnkjU?si=6GShK1msGCTy7LDH",
    },
    testimonial: {
      youtubeSrc: "https://www.youtube.com/embed/x0J6xM96QhQ",
      testimonials: [
        {
          avatar_url: "/images/atletas/viviane.jpeg",
          quote:
            "Quantas lições em um único final de semana. Foram 3 dias, 3 esportes, 3 humores e unimeras variações de sentimentos. No Triton 3 pude me testar, exercitar a paciência e também o carinho comigo mesma. ",
          author: "Viviane",
          company: "TechFlow",
          link_social: "https://www.instagram.com/viviwigand",
        },
        {
          avatar_url: "/images/atletas/elida.jpeg",
          quote:
            "Que fim de semana incrível! Obrigada Triton pela experiência única. Levo para casa uma recordação cheias de boas energias e momentos especiais...",
          author: "Elida",
          company: "TechFlow",
          link_social: "https://www.instagram.com/elidacordeiroo",
        },
        {
          avatar_url: "/images/atletas/bizarelo.jpeg",
          quote:
            "Que dia incrível e que dia forte! Obrigado TRITON pela prova top, segura e com visual fantástico",
          author: "Bizarelo",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bizarelocycling",
        },
      ],
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "21 Ago",
          title: "Sexta-feira",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "12:00 – 18:00",
              title: "Entrega de Kits",
              location: "Sala Araras, Portobello Resort",
            },
            {
              time: "12:00",
              title: "Abertura Arena TRITON",
              location: "Portobello Resort",
            },
            {
              time: "15:15 – 15:30",
              title: "Concentração largada Natação",
              location: "Praia do Portobello Resort",
            },
            { time: "15:33", title: "Largada SPRINT" },
            { time: "15:36", title: "Largada MIDDLE" },
            { time: "15:39", title: "Largada LONG" },
            {
              isCutoff: true,
              title: "Tempos de Corte da Prova",
              details: [
                { label: "SPRINT", value: "40 min" },
                { label: "MIDDLE", value: "80 min" },
                { label: "LONG", value: "120 min" },
              ],
            },
            {
              time: "17:15 – 18:00",
              title: "Premiação Natação",
              location: "Portobello Resort",
            },
          ],
        },
        {
          id: "saturday",
          date: "22 Ago",
          title: "Sábado",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "06:00 – 07:45",
              title: "Ajustes Bike - Barcellos Sports",
              location: "Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              time: "06:30 – 07:30",
              title: "Entrega de kit do ciclismo",
              location: "Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              time: "07:45",
              title: "Concentração largada Ciclismo",
              location:
                "Serra do Piloto em frente ao Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              time: "08:00",
              title: "Largada Prova Ciclismo",
              location:
                "Serra do Piloto em frente ao Parque de Exposições de Mangaratiba (EXPO)",
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Prova",
              details: [
                { label: "SPRINT", value: "2h" },
                { label: "MIDDLE", value: "4h" },
                { label: "LONG", value: "6h" },
              ],
            },
            {
              time: "10:00",
              title: "Abertura Arena TRITON",
              location: "Portobello Resort",
            },
            {
              time: "15:00 – 16:00",
              title: "Premiação Ciclismo",
              location: "Portobello Resort",
            },
          ],
        },
        {
          id: "sunday",
          date: "23 Ago",
          title: "Domingo",
          subtitle: "RACE DAY 3 - THE RUN",
          events: [
            {
              time: "06:00 – 06:30",
              title: "Entrega de kit corrida",
              location: "Sala Araras, Portobelo Resort",
            },
            {
              time: "07:00",
              title: "Largada Prova Corrida",
              location: "Portobello Resort",
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Prova",
              details: [
                { label: "SPRINT", value: "1h15" },
                { label: "MIDDLE", value: "2h30" },
                { label: "LONG", value: "3h45" },
              ],
            },
            {
              time: "10:50 – 11:50",
              title: "Premiação Corrida",
              location: "Portobello Resort",
            },
            {
              time: "12:00 – 13:00",
              title: "Premiação TRITON Geral",
              location: "Portobello Resort",
            },
            {
              time: "13:00 – 14:00",
              title: "Premiação TRITON Age Group",
              location: "Portobello Resort",
            },
          ],
        },
      ],
      importantNote:
        "Todos os horários estão sujeitos a alteração sem aviso prévio devido a circunstâncias imprevistas. Os horários e a ordem de largada também poderão ser ajustados. Recomendamos acompanhar a programação regularmente para se manter atualizado sobre possíveis mudanças de última hora.",
    },
    locations: {
      description:
        "O TRITON Rio 26 acontece em Mangaratiba, um destino que combina o melhor da Serra do Mar com a Costa Verde. Planeje sua viagem, escolha seu hotel parceiro e prepare-se para uma experiência que vai além da competição.",
      experience: {
        image: touristCoast,
        pois: [
          {
            icon: "Compass",
            title: "Explore a Ilha Grande",
            desc: "Eleita uma das ilhas mais bonitas do mundo. Barcos com saídas diárias do centro de Mangaratiba levam você a praias paradisíacas como Lopes Mendes.",
          },
          {
            icon: "Anchor",
            title: "VIDA MARINHA E TRILHAS",
            desc: "Agende localmente passeios para mergulhar em águas calmas e explore trilhas em meio à mata preservada, que levam a cachoeiras escondidas na Serra do Piloto.",
          },
          {
            icon: "Utensils",
            title: "JORNADA GASTRONÔMICA",
            desc: "Experimente frutos do mar frescos e receitas tradicionais nos restaurantes à beira-mar ao longo da costa. Uma ótima dica é o Toca da Garoupa. Ou desfrute das delícias culinárias servidas no próprio Portobello Resort.",
          },
          {
            icon: "Palmtree",
            title: "Portobello Safari",
            desc: "Uma experiência única para toda a família, dentro do próprio Resort Portobello. Visite o maior safári resort do Brasil, com mais de 500 animais em habitats naturais.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "GIG Aeroporto",
          detail: "115 km",
          sub: "~1h 45min",
          color: "from-blue-500/20",
        },
        {
          icon: "Navigation",
          title: "SDU Aeroporto",
          detail: "110 km",
          sub: "~1h 50min",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "Accesso",
          detail: "BR-101",
          sub: "Fácil Conexão",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "Localização",
          detail: "Mangaratiba",
          sub: "Rio de Janeiro",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: fotoResort,
        title: "Portobello Resort",
        description:
          "É o hotel oficial do evento e oferece condições exclusivas para atletas TRITON e suas famílias:",
        benefits: [
          "Todas as refeições incluídas",
          "Gratuidade p/ 2 crianças de até 7 anos",
          "Opções de pagamento parcelado",
        ],
        buttonText: "Reservas",
        whatsappLink:
          "https://api.whatsapp.com/send?phone=552127898000&text=Ol%C3%A1!%20Me%20inscrevi%20no%20TRITON%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20reserva%20em%20Portobello.",
      },
    },
    partners: [
      {
        name: "Lei de Insentivo ao Esporte",
        logo: "/images/partners/events/rio2026/lei-incentivo-logo.png",
        url: "#",
      },
      {
        name: "Instituto Bons Ventos",
        logo: "/images/partners/events/rio2026/instituto-bons-ventos-logo.png",
        url: "#",
      },
      {
        name: "Dobro",
        logo: "/images/partners/events/rio2026/dobro-logo.png",
        url: "#",
      },
      {
        name: "My Safe",
        logo: "/images/partners/events/rio2026/my-safe-logo.png",
        url: "",
      },
      {
        name: "Prefeitura de Mangaratiba",
        logo: "/images/partners/events/rio2026/mangaratiba-logo.png",
        url: "#",
      },
      {
        name: "Equilibrium Saude Integrada",
        logo: "/images/partners/events/rio2026/eq-logo.png",
        url: "#",
      },
      {
        name: "B Drops",
        logo: "/images/partners/events/rio2026/drops.png",
        url: "#",
      },

      {
        name: "Ministerio Esporte",
        logo: "/images/partners/events/rio2026/ministerio-esporte.png",
        url: "#",
      },
    ],
  },
  "qindong-2026": {
    id: "qindong-2026",
    slug: "qindong-2026",
    eventFormat: "triton1",
    title: "Qidong",
    subtitle: "TRITON 1",
    location: "Qidong",
    venue: "Jiangsu",
    country: "China",
    flag: "🇨🇳",
    status: "Completed",
    year: 2026,
    dateText: "31 OCT - 01 NOV",
    fullDateText: "Oct 31 - Nov 01, 2026",
    targetDate: "2026-11-01T08:00:00",
    language: "en",
    registrationLink:
      "https://endurancecui.active.com/new/events/97349504/select-race?e4p=187915b9-9a93-4ced-99f0-839e3e981906&e4ts=1783257039&e4q=02163a21-29c0-4de1-b66e-72afad13e817&e4c=active&e4e=snawe00000000&e4h=59a235dbd7daa5c78eae6eae03177f16&e4rt=Safetynet&_p=9911300500391054",
    registrationStatus: "Closed",
    hero: {
      backgroundImage: heroImgQidong, // Placeholder
      logoImage: logoQidong,
    },
    athleteArea: {
      raceGuideLink:
        "https://drive.google.com/file/d/1T85jA2uPbkRfPtB4xR_8mVZj-sIPDYvU/view?usp=sharing",
      startListApiUrl:
        "https://api.raceresult.com/371805/J1CHIPHJFTLQ2LQWVP319LYWTF2ACT7W",
      mediaPictureUrl:
        "https://static.marathon-photos.com/triton/gallery.html?key=d5864acd59e189fba9d1cfddd11bcebe&race=qidong",
      topFiveApiUrl:
        "https://api.raceresult.com/371805/CZBL6J266FAXH4MGJU4N26DZ1N31QS6U",
      liveResultsApiUrl:
        "https://api.raceresult.com/371805/1KADKP9W8EZRU5RV8PR4OX4XLTOD3WKU",
      clubRankingAPIUrl:
        "https://api.raceresult.com/371805/TIXT5QPHID3FHU2N08FV9PWILK7FD9OP",
    },
    info: {
      title: "Experience the Orient Coast",
      subtitle: "Where Rivers meet the Sea",
      description:
        "Qidong offers a unique racing environment at the convergence of major waterways. Fast, flat, and visually stunning.",
    },
    scoring: {
      title: "GLOBAL POINTS IN THE EAST",
      description:
        "Earn your spot in the World Championship at our premier Asian series stop.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: "",
        video: "https://www.youtube.com/embed/iM_ot3vSexQ?si=ETtFTJHWSe3DN1qJ",
        title: "Natação",
        description: `
          <p>The swim race will take place at Bihai Yintan Scenic Area Beach, renowned for its calm waters, natural shelter from ocean swells, and excellent visibility.</p>
          <br>
          <p>Athletes will start in waves directly from the beach, beginning with LONG, followed by MIDDLE and SPRINT. The swim course follows a loop format:</p>
          <ul class="list-disc pl-5 pt-4">
              <li>SPRINT — 1 lap</li>
              <li>MIDDLE — 2 laps</li>
              <li>LONG — 3 laps</li>
          </ul>
          <br>
          <p>MIDDLE and LONG distances feature Australian exits, adding an extra dynamic element to the race: MIDDLE - 1 exit and LONG - 2 exits</p>
          <br>
          <p>The Open Water Swim division will also offer four distances:</p>
          <ul class="list-disc pl-5 pt-4">
              <li>10 km — 6 laps</li>
              <li>5 km — 3 laps</li>
              <li>3.3 km — 2 laps</li>
              <li>1.66 km — 1 lap</li>
          </ul>
            `,
        distances: [
          { label: "Sprint", val: "700m", p: 33 },
          { label: "Middle", val: "1400m", p: 66 },
          { label: "Long", val: "2100m", p: 100 },
        ],

        stravaIds: {
          sprint: "3490382720997212106",
          middle: "3490382720997212106",
          long: "3490382720997212106",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: "",
        video: "https://www.youtube.com/embed/ChnAi8MZARI?si=F0K-K9Gd-MK5UgAO",
        title: "Ciclismo",
        description: `
          <p>The bike course follows scenic coastal roads renowned for their stunning views and recognized by National Geographic as one of the region's most remarkable routes.</p>
          <br>
          <p>The course is almost entirely flat, providing ideal conditions for athletes aiming to achieve their personal best performances.</p>
          <ul class="list-disc pl-5 pt-4">
              <li>SPRINT — 20 km</li>
              <li>MIDDLE — 36 km</li>
              <li>LONG — 88 km</li>
          </ul>
          <br>
          <p>Hydration stations and restroom facilities will be available along the course.</p>
            `,
        distances: [
          { label: "Sprint", val: "20km", p: 33 },
          { label: "Middle", val: "36km", p: 66 },
          { label: "Long", val: "88km", p: 100 },
        ],
        stravaIds: {
          sprint: "3489887744610501362",
          middle: "3489887744610501362",
          long: "3489887744610501362",
        },
        details: [],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: "",
        video: "https://www.youtube.com/embed/VbdfsFcu6bY?si=d76Tgzl6lQHNn_uO",
        title: "Running",
        description: `
          <p>
          The run course passes through the Golden Beach Scenic Area and Cultural Tourism Avenue, offering athletes stunning coastal scenery and views of the impressive wind turbines that line the route.
          </p>
          <ul class="list-disc pl-5 pt-4">
              <li>SPRINT — 4.5 km</li>
              <li>MIDDLE — 12 km</li>
              <li>LONG — 20 km</li>
          </ul>
          <br>
          <p>Hydration and nutrition stations, including electrolyte drinks and water, will be available at multiple points along the course.</p>
        `,
        distances: [
          { label: "Sprint", val: "4.5km", p: 33 },
          { label: "Middle", val: "12km", p: 66 },
          { label: "Long", val: "20km", p: 100 },
        ],
        stravaIds: {
          sprint: "3490379193741390584",
          middle: "3490379193741390584",
          long: "3490379193741390584",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "700m",
          bike: "20km",
          run: "4,5km",
        },
        {
          name: "MIDDLE",
          swim: "1400m",
          bike: "36km",
          run: "12km",
        },
        {
          name: "LONG",
          swim: "2100m",
          bike: "88km",
          run: "20km",
        },
      ],
      disableMixMatch: true,
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "30 Oct",
          title: "Friday",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "10:00 – 18:00",
              title: "Check-in & Race Pick-up",
              location: "Evergrande Venice Resort",
            },
          ],
        },
        {
          id: "saturday",
          date: "31 Oct",
          title: "Saturday",
          subtitle: "Race Prep & Kids Event",
          events: [
            {
              time: "08:00 – 18:00",
              title: "Athlete Check-in & Race Kit Pick-up",
              location: "Yuantuojiao Tourist",
            },
            {
              time: "10:00 – 11:00",
              title: "Kids Swimming Test (not open to adults)",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "10:00 – 11:30",
              title: "Kids Transition Area Open",
              location: "Yuantuojiao Tourist",
            },
            {
              time: "11:30 – 11:45",
              title: "Kids Briefing & Warm-up",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "11:45",
              title: "Kids Triathlon Wave Start",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "13:30",
              title: "Kids Triathlon Cut-off",
              location: "Yuantuojiao Tourist",
            },
            {
              time: "13:30 – 14:00",
              title: "Kids Triathlon Award Ceremonies",
              location: "Yuantuojiao Tourist",
            },
            {
              time: "14:00 – 18:00",
              title: "Repair & Transition Area Open (adult)",
              location: "Yuantuojiao Tourist",
            },
            {
              time: "15:00 – 16:00",
              title: "Adult Swimming Test (including open water & triathlon)",
              location: "Yuantuojiao Tourist",
            },
          ],
        },
        {
          id: "sunday",
          date: "1 Nov",
          title: "Sunday",
          subtitle: "Race Day",
          events: [
            {
              time: "05:00 – 06:30",
              title: "Transition Area Open",
              location: "Yuantuojiao Tourist",
            },
            {
              time: "06:15 – 06:45",
              title: "Athlete Check-in & Wait at start",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "07:00",
              title: "TRITON 1 Swim Wave Start (LONG > MIDDLE > SPRINT)",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "08:15 – 08:45",
              title: "Open Water Swim Wave Check-in",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "08:30",
              title: "TRITON 1 Swim Cut-off",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "09:00",
              title: "Open Water Swim Wave Start",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "10:00 – 14:00",
              title: "Award Ceremonies",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "12:30",
              title: "TRITON 1 Bike Cut-off",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "14:30",
              title: "Open Water Swim Cut-off",
              location: "Bihai Yintan Scenic Area Beach",
            },
            {
              time: "15:30",
              title: "Run Cut-off",
              location: "Bihai Yintan Scenic Area Beach",
            },
          ],
        },
      ],
      importantNote: "",
    },
    locations: {
      description:
        "Plan your trip and make the most of your TRITON experience in Qidong. Enjoy a fast-growing coastal destination with unique local culture, fresh seafood, and scenic courses where the rivers meet the sea.",
      experience: {
        image: landScapeQidong, // Placeholder
        pois: [
          {
            icon: "Compass",
            title: "EXPLORE YUANTUOJIAO",
            desc: "Discover one of China's most unique coastal destinations, where the Yangtze River meets the East China Sea. Enjoy serene beaches and the charm of Yuantuojiao Tourist Resort.",
          },
          {
            icon: "Anchor",
            title: "COASTLINE & BEACHES",
            desc: "Explore Qidong’s scenic coastline, featuring beachfront promenades, oceanfront parks, and expansive open spaces perfect for walking, relaxing, and enjoying the seaside environment.",
          },
          {
            icon: "Utensils",
            title: "SEAFOOD & LOCAL FLAVORS",
            desc: "Savor Qidong’s renowned fresh seafood and the authentic flavors of Jiangsu cuisine, celebrated for its refined taste, premium ingredients, and regional specialties.",
          },
          {
            icon: "Palmtree",
            title: "CULTURE & HERITAGE",
            desc: "Experience the rich cultural heritage of Jiangsu Province, where centuries of history, traditional Chinese architecture, and warm local hospitality come together.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "PVG Airport",
          detail: "110 km",
          sub: "~90min",
          color: "from-blue-500/20",
        },
        {
          icon: "Navigation",
          title: "Shanghai Station",
          detail: "RAILWAY",
          sub: "~1h58min",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "ACCESS",
          detail: "EXPY G40",
          sub: "Shangai Connection",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "Location",
          detail: "QIDONG",
          sub: "Yuantuojiao Tourist Resort",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: qidongHotel, // Placeholder
        title: "Yuantuojiao Resort",
        description:
          "One of China's largest seaside resorts, offering direct beach access, premium facilities, and the ideal race-week atmosphere. ",
        benefits: [
          "Exclusive rates for TRITON athletes",
          "Early race-day breakfast",
          "Late check-out available",
        ],
        buttonText: "Book Now",
        whatsappLink:
          "https://endurancecui.active.com/new/events/97349504/select-race?e4p=187915b9-9a93-4ced-99f0-839e3e981906&e4ts=1783257039&e4q=02163a21-29c0-4de1-b66e-72afad13e817&e4c=active&e4e=snawe00000000&e4h=59a235dbd7daa5c78eae6eae03177f16&e4rt=Safetynet&_p=9911300500391054",
      },
    },
    partners: [
      {
        name: "Marathon Photos",
        logo: "/images/partners/marathon-photos-logo.png",
        url: "",
      },
    ],
  },
  "lisboa-2026": {
    id: "lisboa-2026",
    slug: "lisboa-2026",
    eventFormat: "triton1",
    title: "Lisboa",
    subtitle: "TRITON 1",
    location: "Parque das Nações",
    venue: "Lisbon, Portugal",
    country: "Portugal",
    flag: "🇵🇹",
    status: "Completed",
    year: 2026,
    dateText: "SEP 05",
    fullDateText: "September 4, 2026",
    targetDate: "2026-09-05T05:00:00",
    language: "en",
    registrationLink:
      "https://register.hakuapp.com/?event=9ce0f9c87c1b43a8b97a",
    registrationStatus: "Closed",
    athleteArea: {
      raceGuideLink: "/docs/race-guide/athlete_guide_lisbon26.pdf",
      startListApiUrl:
        "https://api.raceresult.com/371805/XN2SPAM4PV33WMM7YFAM06MGTI9V50QE",
      mediaPictureUrl:
        "https://marathonphotos.live/Event/Sports%2FMPUK%2F2026%2FTriton1%20Lisboa/",
      topFiveApiUrl:
        "https://api.raceresult.com/371805/AG1SSDYAYQ3FV5UGAF4YU8UM3G02KN27",
      liveResultsApiUrl:
        "https://api.raceresult.com/371805/OUVYM0LYEY2A76K0EPV6ZRQETQ3XMBF3",
      liveResultsUrl: "https://results.multicrono.com/triton-lisboa-26",
    },
    hero: {
      backgroundImage: heroImgLisboa,
      logoImage: logoLisboa,
    },
    info: {
      title: "Lisbon Triton",
      subtitle: "Race in the heart of Portugal",
      description:
        "Experience the beautiful coast of Lisbon in this epic TRITON 1 event.",
    },
    scoring: {
      title: "GLOBAL POINTS",
      description: "Earn points for the global ranking.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: swimPicLisboa,
        title: "Natação",
        description: `
            <p>The swim takes place in Doca dos Olivais, a man-made lake located next to Lisbon’s iconic waterfront. Athletes enter the water from the Oceanário de Lisboa side, with the course positioned just a short distance from the transition area for a smooth race experience.</p>
            <br>
            <p>With calm, still waters and an average temperature of 18°C to 19°C (64°F–66°F), the venue offers excellent conditions for athletes. </p>
            <br>
            <p>The swim course is designed as a loop format</p>
            <ul class="list-disc pl-5 pt-4">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 3 laps</li>
            </ul>
            <br>
            <p>Waves are, SPRINT  first, MIDDLE second and LONG, third. The number of waves for each distance may vary according to the number of participants.</p>

          
            `,
        distances: [
          { label: "Sprint", val: "600m", p: 33 },
          { label: "Middle", val: "1200m", p: 66 },
          { label: "Long", val: "1800m", p: 100 },
        ],

        stravaIds: {
          sprint: "3442206601619587448",
          middle: "3442186454436027514",
          long: "3514199409116588682",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: bikePicLisboa,
        title: "Ciclismo",
        description: `
             <strong>100% CLOSED TO TRAFFIC</strong>
             <br><br>
            <p>One of the few urban triathlon bike courses in Lisbon that is fully closed to traffic, providing a safe and fast racing experience.</p>
            <p>The course is a 21.5 km multi-lap circuit:</p><br>
            <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
<p>Starting from Transition, athletes head north along Avenida D. João II before joining the IC2 highway. The course is predominantly flat and fast, featuring gentle rolling terrain and a gradual 1 km climb near the turnaround point.</p><br>
<p>A Bike Aid Station is located at the turnaround area and is accessible at the start of each new lap. Please note that littering is only permitted within the designated aid station zone and may result in disqualification if done elsewhere.</p>`,
        distances: [
          { label: "Sprint", val: "21.5km", p: 33 },
          { label: "Middle", val: "43km", p: 66 },
          { label: "Long", val: "86km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442190057377176544",
          middle: "3514206730520669716",
          long: "3514208343517162558",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: runPicLisboa,
        title: "Corrida",
        description: `
        <p>The run course starts from the Transition Zone and follows a flat, multi-lap route, creating an exciting and spectator-friendly atmosphere throughout the race.</p><br>

        <strong>The course is a 4 km multi-lap circuit:</strong><br><br>

        <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
        <p>Athletes will find one aid station approximately every 2 km, located near the midpoint of the course. One turnaround point is positioned near the iconic Vasco da Gama Bridge, one of the longest bridges in Europe, while the other is located closer to the Transition Zone.</p><br>
        <p>The Finish Line is located on Rossio dos Olivais, directly in front of Doca dos Olivais and the Vasco da Gama Mall, where the Recovery Zone awaits finishers.</p><br>
        
            `,
        distances: [
          { label: "Sprint", val: "4km", p: 33 },
          { label: "Middle", val: "8km", p: 66 },
          { label: "Long", val: "16km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442184922483070074",
          middle: "3514202065593315860",
          long: "3514203195016413614",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "600m",
          bike: "21.5km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1200m",
          bike: "43km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1800m",
          bike: "86km",
          run: "20km",
        },
      ],
    },
    extraEvent: {
      imageSrc: "/images/eventos/lisboa-2026/event-extra.jpg",
      imageAlt: "Extra Event",
      ctaText: "Register now",
      ctaLink: "https://register.hakuapp.com/?event=9ce0f9c87c1b43a8b97a",
      badge: "EXTRA EXPERIENCE",
      title: "TRITON KIDS & FAMILY",
      subtitle: "",
      description: `<div class="space-y-4">
        <p>Create unforgettable memories and experience the spirit of TRITON together. Whether you choose the Family Swim & Run or the TRITON Family Triathlon, every team starts, races, and finishes side by side.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          <div class="bg-white/5 p-4 rounded-xl border border-white/10">
            <h4 class="font-bold text-triton-red text-base mb-2">Family Swim & Run</h4>
            <ul class="text-sm space-y-1 text-gray-300">
              <li><strong class="text-white">Ages:</strong> 8–11 (accompanied by family members of any age)</li>
              <li><strong class="text-white">Start:</strong> 4:00 PM</li>
              <li><strong class="text-white">Distance:</strong> 50 m swim + 1 km run</li>
            </ul>
          </div>
          <div class="bg-white/5 p-4 rounded-xl border border-white/10">
            <h4 class="font-bold text-triton-red text-base mb-2">TRITON Family Triathlon</h4>
            <ul class="text-sm space-y-1 text-gray-300">
              <li><strong class="text-white">Ages:</strong> 12–15 (accompanied by family members of any age)</li>
              <li><strong class="text-white">Start:</strong> 4:30 PM</li>
              <li><strong class="text-white">Distance:</strong> 200 m swim + 5 km bike + 2 km run</li>
            </ul>
          </div>
        </div>
        <p class="text-sm text-gray-300"><strong class="text-white">Team Rules:</strong> Each team must consist of 2 or 3 family members. The entire course must be completed together—this is not a relay race.</p>
        <p class="text-sm font-medium text-white flex items-center gap-2"><span>🏆</span> <span><strong>Awards Ceremony:</strong> Following the completion of both events.</span></p>
      </div>`,
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "4 Sept",
          title: "Friday",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "09:00 – 18:00",
              title: "No Activities Scheduled",
              location: "",
            },
          ],
        },
        {
          id: "saturday",
          date: "5 Sept",
          title: "Saturday",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "10:00 – 19:00",
              title: "Race Office",
              description: "Next to finish-line - by the Iberia Lince Statue",
              location: "Rossio dos Olivais, Parque das Nações",
            },
            {
              time: "10:00 – 19:00",
              title: "Expo Village",
              location: "At the finish-line",
            },
            {
              time: "16:00",
              title: "Kids & Parents, Swim & Run",
              location:
                "Meeting point (15:00) at Race Office (at the finish-line)",
            },
            {
              time: "16:30",
              title: "Family Triathlon",
              location:
                "Meeting point (15:00) at Race Office (at the finish-line)",
            },
            {
              time: "16:30 - 17:30",
              title: "Swim course practice",
              location: "At swim start",
            },
            {
              time: "19:00",
              title: "Athletes Dinner Time",
              description: "(Optional: buy tickets at race office)",
              location: `Restaurant next to finish-line - <a href="https://www.casadofrango.pt/en" target="_blank" rel="noopener noreferrer" class="underline text-triton-red hover:text-white transition-colors">Casa do Frango</a>`,
            },
          ],
        },
        {
          id: "sunday",
          date: "6 Sept",
          title: "Sunday",
          subtitle: "RACE DAY 3 - THE RUN",
          events: [
            {
              time: "05:30 - 07:00",
              title: "Bike Check-In",
              location: "Transition Zone: at swim exit",
            },
            {
              time: "06:00 – 07:00",
              title: "Last Minute Race Office",
              location: "At the finish-line",
            },
            {
              time: "07:00",
              title: "Swim Warm Up",
              location: "At swim start venue",
            },
            {
              time: "07:15",
              title: "Triton Angels Start",
              location: "At swim start venue",
            },
            {
              time: "07:30",
              title: "Sprint and Corporate Relay Start",
              location: "At swim start venue",
            },
            {
              time: "07:33",
              title: "Middle Start",
              location: "At swim start venue",
            },
            {
              time: "07:36",
              title: "Long Start",
              location: "At swim start venue",
            },
            {
              time: "08:45",
              title: "Race Awards (Estimated) - Sprint Age-Groups",
              location: "At the finish-line",
            },
            {
              time: "09:15",
              title: "Race Awards (Estimated) - Corporate",
              location: "At the finish-line",
            },
            {
              time: "09:30",
              title: "Race Awards (Estimated) - Sprint Overall Ladies and Men",
              location: "At the finish-line",
            },
            {
              time: "09:40",
              title: "Race Awards (Estimated) - Middle Age-Groups",
              location: "At the finish-line",
            },
            {
              time: "10:30",
              title: "Race Awards (Estimated) - Middle Overall Ladies and Men",
              location: "At the finish-line",
            },
            {
              time: "11:30",
              title: "Race Awards (Estimated) - Long Age-Groups",
              location: "At the finish-line",
            },
            {
              time: "13:00",
              title: "Race Awards (Estimated) - Long Overall Ladies and Men",
              location: "At the finish-line",
            },
            {
              time: "14:30",
              title: "Last Finisher (Estimated)",
              location: "At the finish-line",
            },
          ],
        },
      ],
      importantNote: "",
    },
    locations: {
      description: "",
      experience: {
        image: lisboaExperienceImage,
        pois: [
          {
            icon: "Compass",
            title: "Explore a Lisbon",
            desc: "Discover Lisbon’s historic heart, from the charming streets of Alfama and Baixa to the iconic Belém district. Experience centuries of history, traditional architecture, and the vibrant atmosphere of Portugal’s capital.",
          },
          {
            icon: "Anchor",
            title: "COASTLINE & BEACHES",
            desc: "Enjoy Lisbon’s Atlantic coastline, with easy access to famous beaches such as Cascais, Carcavelos, and Costa da Caparica. Perfect for relaxation, outdoor activities, and family moments.",
          },
          {
            icon: "Utensils",
            title: "PORTUGUESE GASTRONOMY",
            desc: "Savor Portugal’s renowned cuisine, from fresh seafood and traditional dishes to the iconic Pastéis de Belém. Lisbon offers authentic flavors at every turn.",
          },
          {
            icon: "Palmtree",
            title: "CULTURE & LOCAL EXPERIENCES",
            desc: "Experience Lisbon through Fado, lively squares, riverside sunsets, local markets, and cultural attractions. A city full of unique experiences beyond race weekend.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "LIS Aeroporto",
          detail: "4 km",
          sub: "~10min",
          color: "from-blue-500/20",
        },
        {
          icon: "Track",
          title: "Metro & Train",
          detail: "ORIENTE STATION",
          sub: "2 min walk",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "ROAD ACCESS",
          detail: "A1 & A2",
          sub: "National & International Links ",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "LOCATION",
          detail: "PQ. DAS NAÇÕES",
          sub: "Lisbon",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: fotoResortLisboa,
        title: "Tivoli",
        description:
          "The Tivoli Oriente Lisboa Hotel is the official hotel of TRITON Lisboa, offering the best location for athletes and their families.",
        benefits: [
          "Close to airport",
          "Our staff hotel",
          "700 meters from race venue",
        ],
        buttonText: "Contact Us",
        whatsappLink: "https://www.nh-hotels.com/pt/hoteis/lisboa",
      },
    },
    afterMovie: {
      youtubeSrc: "uF-G6jTNDLQ?si=qfYeZlMsdkWxfshZ",
    },
    testimonial: {
      youtubeSrc: "",
      testimonials: [
        {
          avatar_url: "/images/atletas/viviane.jpeg",
          quote:
            "Quantas lições em um único final de semana. Foram 3 dias, 3 esportes, 3 humores e unimeras variações de sentimentos. No Triton 3 pude me testar, exercitar a paciência e também o carinho comigo mesma. ",
          author: "Viviane",
          company: "TechFlow",
          link_social: "https://www.instagram.com/viviwigand",
        },
        {
          avatar_url: "/images/atletas/elida.jpeg",
          quote:
            "Que fim de semana incrível! Obrigada Triton pela experiência única. Levo para casa uma recordação cheias de boas energias e momentos especiais...",
          author: "Elida",
          company: "TechFlow",
          link_social: "https://www.instagram.com/elidacordeiroo",
        },
        {
          avatar_url: "/images/atletas/bizarelo.jpeg",
          quote:
            "Que dia incrível e que dia forte! Obrigado TRITON pela prova top, segura e com visual fantástico",
          author: "Bizarelo",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bizarelocycling",
        },
      ],
    },
    partners: [
      {
        name: "Câmara Municipal de Lisboa",
        logo: "/images/eventos/lisboa-2026/partners/logo-camara-lisboa.png",
        url: "#",
      },
      {
        name: "Instituto Português do Desporto e Juventude",
        logo: "/images/eventos/lisboa-2026/partners/logo-instituto-portugues.png",
        url: "#",
      },
      {
        name: "Loff",
        logo: "/images/eventos/lisboa-2026/partners/logo-loff.png",
        url: "#",
      },
      {
        name: "Parque das Nações",
        logo: "/images/eventos/lisboa-2026/partners/logo-parque-nacoes.png",
        url: "#",
      },
      {
        name: "Snupe",
        logo: "/images/eventos/lisboa-2026/partners/logo-snupe.png",
        url: "#",
      },
      {
        name: "Tivoli",
        logo: "/images/eventos/lisboa-2026/partners/logo-tivoli.png",
        url: "#",
      },
    ],
  },
  "salvador-2027": {
    id: "salvador-2027",
    slug: "salvador-2027",
    eventFormat: "triton1",
    title: "Bahia",
    subtitle: "TRITON 1",
    location: "Piatã, Bahia",
    venue: "Piatã",
    country: "Brazil",
    flag: "🇧🇷",
    status: "Confirmed",
    year: 2027,
    dateText: "ABR 11",
    fullDateText: "April 11, 2027",
    targetDate: "2027-04-11T08:00:00",
    language: "pt-BR",
    registrationLink:
      "https://www.ticketsports.com.br/e/triton-1-salvador-86852",
    hero: {
      backgroundImage: heroImgSalvador, // Placeholder
      logoImage: logoSalvador,
    },
    info: {
      title: "The Ultimate Challenge in Bahia",
      subtitle: "Race through History",
      description:
        "Experience the magic of Salvador, where history meets endurance. Our TRITON 1 format brings all the excitement into one epic day of racing along the beautiful Brazilian coast.",
    },
    scoring: {
      title: "SCORING IN THE HEART OF BRAZIL",
      description:
        "Compete for points in the global ranking while enjoying the unique energy of Salvador.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: swimPic,
        title: "Natação",
        description: `
            <p>A natação acontece na praia de Placaford, a poucos metros da arena montada na praça de Piatã. A largada será em ondas, iniciando pelo SPRINT, seguido do MIDDLE e do LONG, com saída diretamente da areia. O percurso será delimitado por boias e realizado em voltas.</p>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">
                <li><span class="highlight">SPRINT</span> — 1 volta</li>
                <li><span class="highlight">MIDDLE</span> — 2 voltas</li>
                <li><span class="highlight">LONG</span> — 3 voltas</li>
            </ul>
            <br>
          
            <p>As distâncias MIDDLE e LONG contam com saídas australianas, adicionando ainda mais dinâmica à prova, sendo 1 saída para o MIDDLE e 2 saídas para o LONG.</p>
            
            <br>
            <strong>Informações Adicionais:</strong><br>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">

                <li>Wetsuit permitido se a água estiver < 22ºC (quando liberado).</li>
                <li>Bóia de segurança permitida somente no SPRINT (corda até 40 cm).</li>
            </ul>
          
            `,
        distances: [
          { label: "Sprint", val: "500m", p: 33 },
          { label: "Middle", val: "1000m", p: 66 },
          { label: "Long", val: "1500m", p: 100 },
        ],
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: bikePicSalvador,
        title: "Ciclismo",
        description: `
            <p>Saindo da área de transição, localizada a poucos metros da arena de prova, o triatleta seguirá em direção à Av. Orlando Gomes, passando pela Av. 29 de Março e realizando o retorno na Via Regional.</p>
            <br>
            <strong>O percurso será realizado em voltas:</strong>
            <br><br>
            <ul style="list-style-type: disc; padding-left: 20px;">
                <li><span class="highlight">SPRINT</span> — 1 volta</li>
                <li><span class="highlight">MIDDLE</span> — 2 voltas</li>
                <li><span class="highlight">LONG</span> — 3 voltas</li>
            </ul>
            <br>
          
            <p>Haverá um ponto de abastecimento na entrada da Av. Orlando Gomes. Nesse mesmo local, também estará disponível um ponto de apoio mecânico.</p>
            
            <br>
            <strong>Informações Adicionais:</strong><br>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">

                <li>Bikes permitidas: TT, speed ou MTB.</li>
                <li>Capacete duro e afivelado obrigatório sempre com a bike.</li>
                <li>Vácuo: 12 m; 25s para ultrapassagem (infração = cartão azul).</li>
                <li>Proibido descartar lixo fora das áreas indicadas (cartão azul).</li>
            </ul>
          
            `,
        distances: [
          { label: "Sprint", val: "20km", p: 33 },
          { label: "Middle", val: "40km", p: 66 },
          { label: "Long", val: "60km", p: 100 },
        ],
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: runPicSalvador,
        title: "Corrida",
        description: `
            <p>Caracterizado por um percurso totalmente plano e 100% à beira-mar. Ao sair da área de transição, o triatleta seguirá em direção ao ponto de retorno, localizado na Av. Oceânica, após a 3ª ponte. Serão dois pontos de abastecimento, sendo um logo na saída da transição e outro a 500m antes do retorno.</p>
            <br>
            <strong>O percurso será realizado em voltas:</strong>
<br>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">
                <li><span class="highlight">SPRINT</span> — 1 volta</li>
                <li><span class="highlight">MIDDLE</span> — 2 voltas</li>
                <li><span class="highlight">LONG</span> — 3 voltas</li>
            </ul>
            <br>
            <strong>Informações Adicionais:</strong><br>
            <br>
            <ul style="list-style-type: disc; padding-left: 20px;">
                <li>Número de peito obrigatório e visível na frente.</li>
                <li>Atletas masculinos: camiseta obrigatória (sem camiseta = desclassificação).</li>
                <li>Proibido fones/equipamentos de som (cartão amarelo e pode evoluir para desclassificação).</li>
            </ul>
          
            `,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "15km", p: 100 },
        ],
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "500m",
          bike: "20km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1000m",
          bike: "40km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1500m",
          bike: "60km",
          run: "15km",
        },
      ],
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "9 Abr",
          title: "Sexta-feira",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "09:00 – 18:00",
              title: "Entrega de Kits",
              location: "A confirmar",
            },
          ],
        },
        {
          id: "saturday",
          date: "10 Abr",
          title: "Sábado",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "09:00 – 12:00",
              title: "Entrega de kit",
              location: "A confirmar",
            },
            {
              time: "14:00 – 18:00",
              title: "Bike Check In",
              location:
                "Arena TRITON - Praça Piatã - Av. Octávio Mangabeira 1988",
            },
          ],
        },
        {
          id: "sunday",
          date: "11 Abr",
          title: "Domingo",
          subtitle: "RACE DAY 3 - THE RUN",
          events: [
            {
              time: "04:10 – 05:40",
              title: "Minutos Finais Bike Check In ",
              location:
                "Arena TRITON - Praça Piatã - Av. Octávio Mangabeira 1988",
            },
            {
              time: "05:45",
              title: "Largada Atletas PCDs",
              location: "Praia de Placaford",
            },
            {
              time: "06:00",
              title: "Largada SPRINT",
              location: "Praia de Placaford",
            },
            {
              time: "06:03",
              title: "Largada MIDDLE",
              location: "Praia de Placaford",
            },
            {
              time: "06:06",
              title: "Largada LONG",
              location: "Praia de Placaford",
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Natação",
              details: [
                { label: "SPRINT", value: "20min" },
                { label: "MIDDLE", value: "40min" },
                { label: "LONG", value: "1h00" },
              ],
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Ciclismo",
              details: [
                { label: "SPRINT", value: "1h00" },
                { label: "MIDDLE", value: "2h00" },
                { label: "LONG", value: "3h00" },
              ],
            },
            {
              isCutoff: true,
              title: "Tempos de Corte da Corrida",
              details: [
                { label: "SPRINT", value: "40min" },
                { label: "MIDDLE", value: "1h00" },
                { label: "LONG", value: "2h00" },
              ],
            },

            {
              time: "08:30",
              title: "Premiação SPRINT",
              location:
                "Arena TRITON - Praça Piatã - Av. Octávio Mangabeira 1988",
            },
            {
              time: "10:30",
              title: "Premiação MIDDLE",
              location:
                "Arena TRITON - Praça Piatã - Av. Octávio Mangabeira 1988",
            },
            {
              time: "12:30",
              title: "Premiação LONG",
              location:
                "Arena TRITON - Praça Piatã - Av. Octávio Mangabeira 1988",
            },
          ],
        },
      ],
      importantNote:
        "Todos os horários estão sujeitos a alteração sem aviso prévio devido a circunstâncias imprevistas. Os horários e a ordem de largada também poderão ser ajustados. Recomendamos acompanhar a programação regularmente para se manter atualizado sobre possíveis mudanças de última hora.",
    },
    locations: {
      description:
        "Planeje sua viagem e aproveite ao máximo sua jornada no TRITON. Localizada em um dos destinos mais vibrantes e históricos do Brasil, Salvador combina praias, cultura, gastronomia e energia única, tornando a experiência do TRITON ainda mais inesquecível.",
      experience: {
        image: salvadorExperienceImage, // Placeholder
        pois: [
          {
            icon: "Compass",
            title: "Explore Salvador",
            desc: "Explore o Centro Histórico, o Pelourinho e os principais cartões-postais da primeira capital do Brasil, mergulhando na energia e na cultura baiana.",
          },
          {
            icon: "Utensils",
            title: "PRAIAS & ORLA",
            desc: "Aproveite a extensa orla de Salvador, com praias urbanas, calçadões e cenários perfeitos para relaxar, treinar ou curtir com a família.",
          },
          {
            icon: "Anchor",
            title: "JORNADA GASTRONÔMICA",
            desc: "Descubra os sabores únicos da culinária baiana, com restaurantes à beira-mar, frutos do mar frescos e pratos típicos como acarajé, moqueca e abará. ",
          },
          {
            icon: "Palmtree",
            title: "MÚSICA & EXPERIÊNCIAS LOCAIS",
            desc: "Viva a atmosfera vibrante da cidade com música ao vivo, pôr do sol à beira-mar e experiências que fazem de Salvador um destino inesquecível dentro e fora da prova.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "SSA Aeroporto",
          detail: "13 km",
          sub: "~25min",
          color: "from-blue-500/20",
        },
        {
          icon: "Navigation",
          title: "Acesso",
          detail: "Via Orla",
          sub: "Fácil Conexão",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "Uber",
          detail: "Custo",
          sub: "R$25 - R$50",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "Localização",
          detail: "Praia de Piatã",
          sub: "Salvador",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: fotoResortSalvador,
        title: "Vila Bahia",
        description: "Agência oficial de turismo do TRITON Salvador. ",
        benefits: ["Passagem Aérea", "Transfer", "Hospedagem", "Suporte Local"],
        buttonText: "Entre em contato",
        whatsappLink:
          "https://api.whatsapp.com/send/?phone=5571991468904&text&type=phone_number&app_absent=0",
      },
    },
    afterMovie: {
      youtubeSrc: "l1qDnK5J-QM?si=B1vCXdQWVo_rL-hc",
    },
    testimonial: {
      youtubeSrc: "https://www.youtube.com/embed/rTUEVYYoyjE",
      testimonials: [
        {
          avatar_url: "/images/atletas/debora-mares.jpeg",
          quote:
            "Que experiência absurda foi o Triton. @triton1salvador Obrigada, foi simplesmente incrível fazer parte disso! 💙🏊‍♀️🚴‍♀️🏃‍♀️",
          author: "Débora Mares",
          company: "TechFlow",
          link_social: "https://www.instagram.com/deboramares_/",
        },
        {
          avatar_url: "/images/atletas/bruno-doria.jpeg",
          quote:
            "Mais uma vez impecável @triton1salvador , que prova incrível! É um enorme prazer em ser embaixador @tritonws_br Brasil!",
          author: "Bruno Doria",
          company: "TechFlow",
          link_social: "https://www.instagram.com/brunodoria_/",
        },
        {
          avatar_url: "/images/atletas/diego-fonseca.jpeg",
          quote:
            "Foi sensacional competir em salvador ao lado de muita gente bruta. Prova que testou minha mente a cada minuto!",
          author: "Diego Fonseca",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bucodiegofonseca/",
        },
      ],
    },
    partners: [
      {
        name: "Esportiva Bet",
        logo: "/images/eventos/salvador-2027/esportiva-bet-logo.png",
        url: "#",
      },
    ],
  },
  "lisboa-2027": {
    id: "lisboa-2027",
    slug: "lisboa-2027",
    eventFormat: "triton1",
    title: "Lisboa",
    subtitle: "TRITON 1",
    location: "Parque das Nações",
    venue: "Parque das Nações",
    country: "Portugal",
    flag: "🇵🇹",
    status: "Confirmed",
    year: 2027,
    dateText: "SEP 12",
    fullDateText: "Sep 11 . 12, 2027",
    targetDate: "2027-09-12T08:00:00",
    language: "en",
    registrationLink:
      "https://register.hakuapp.com/?event=4a449a61911ec49b146b",
    hero: {
      backgroundImage: heroImgLisboa27,
      logoImage: logoLisboa,
    },
    info: {
      title: "Lisbon Triton",
      subtitle: "Race in the heart of Portugal",
      description:
        "Experience the beautiful coast of Lisbon in this epic TRITON 1 event.",
    },
    scoring: {
      title: "GLOBAL POINTS",
      description: "Earn points for the global ranking.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "9 Sept",
        startTime: "15:30",
        image: swimPicLisboa,
        title: "Natação",
        description: `
            <p>The swim takes place in Doca dos Olivais, a man-made lake located next to Lisbon’s iconic waterfront. Athletes enter the water from the Oceanário de Lisboa side, with the course positioned just a short distance from the transition area for a smooth race experience.</p>
            <br>
            <p>With calm, still waters and an average temperature of 18°C to 19°C (64°F–66°F), the venue offers excellent conditions for athletes. </p>
            <br>
            <p>The swim course is designed as a loop format</p>
            <ul class="list-disc pl-5 pt-4">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 3 laps</li>
            </ul>
            <br>
            <p>Waves are, SPRINT  first, MIDDLE second and LONG, third. The number of waves for each distance may vary according to the number of participants.</p>

          
            `,
        distances: [
          { label: "Sprint", val: "600m", p: 33 },
          { label: "Middle", val: "1200m", p: 66 },
          { label: "Long", val: "1800m", p: 100 },
        ],

        stravaIds: {
          sprint: "3442206601619587448",
          middle: "3442186454436027514",
          long: "3514199409116588682",
        },
      },
      bike: {
        day: "Dia 2",
        date: "10 Sept",
        startTime: "08:00",
        image: bikePicLisboa,
        title: "Ciclismo",
        description: `
             <strong>100% CLOSED TO TRAFFIC</strong>
             <br><br>
            <p>One of the few urban triathlon bike courses in Lisbon that is fully closed to traffic, providing a safe and fast racing experience.</p>
            <p>The course is a 21.5 km multi-lap circuit:</p><br>
            <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
<p>Starting from Transition, athletes head north along Avenida D. João II before joining the IC2 highway. The course is predominantly flat and fast, featuring gentle rolling terrain and a gradual 1 km climb near the turnaround point.</p><br>
<p>A Bike Aid Station is located at the turnaround area and is accessible at the start of each new lap. Please note that littering is only permitted within the designated aid station zone and may result in disqualification if done elsewhere.</p>`,
        distances: [
          { label: "Sprint", val: "21.5km", p: 33 },
          { label: "Middle", val: "43km", p: 66 },
          { label: "Long", val: "86km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442190057377176544",
          middle: "3514206730520669716",
          long: "3514208343517162558",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "11 Sept",
        startTime: "08:00",
        image: runPicLisboa,
        title: "Corrida",
        description: `
        <p>The run course starts from the Transition Zone and follows a flat, multi-lap route, creating an exciting and spectator-friendly atmosphere throughout the race.</p><br>

        <strong>The course is a 5 km multi-lap circuit:</strong><br><br>

        <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
        <p>Athletes will find one aid station approximately every 2.5 km, located near the midpoint of the course. One turnaround point is positioned near the iconic Vasco da Gama Bridge, one of the longest bridges in Europe, while the other is located closer to the Transition Zone.</p><br>
        <p>The Finish Line is located on Rossio dos Olivais, directly in front of Doca dos Olivais and the Vasco da Gama Mall, where the Recovery Zone awaits finishers.</p><br>
        
            `,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "20km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442184922483070074",
          middle: "3514202065593315860",
          long: "3514203195016413614",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "600m",
          bike: "21.5km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1200m",
          bike: "43km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1800m",
          bike: "86km",
          run: "20km",
        },
      ],
    },
    // extraEvent: {
    //   imageSrc: "/images/eventos/lisboa-2026/event-extra.jpg",
    //   imageAlt: "Extra Event",
    //   ctaText:"Register now",
    //   ctaLink:"https://register.hakuapp.com/?event=9ce0f9c87c1b43a8b97a",
    //   badge:"EXTRA EXPERIENCE",
    //   title: "TRITON KIDS & FAMILY",
    //   subtitle: "",
    //   description: `<div class="space-y-4">
    //     <p>Create unforgettable memories and experience the spirit of TRITON together. Whether you choose the Family Swim & Run or the TRITON Family Triathlon, every team starts, races, and finishes side by side.</p>
    //     <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
    //       <div class="bg-white/5 p-4 rounded-xl border border-white/10">
    //         <h4 class="font-bold text-triton-red text-base mb-2">Family Swim & Run</h4>
    //         <ul class="text-sm space-y-1 text-gray-300">
    //           <li><strong class="text-white">Ages:</strong> 8–11 (accompanied by family members of any age)</li>
    //           <li><strong class="text-white">Start:</strong> 4:00 PM</li>
    //           <li><strong class="text-white">Distance:</strong> 50 m swim + 1 km run</li>
    //         </ul>
    //       </div>
    //       <div class="bg-white/5 p-4 rounded-xl border border-white/10">
    //         <h4 class="font-bold text-triton-red text-base mb-2">TRITON Family Triathlon</h4>
    //         <ul class="text-sm space-y-1 text-gray-300">
    //           <li><strong class="text-white">Ages:</strong> 12–15 (accompanied by family members of any age)</li>
    //           <li><strong class="text-white">Start:</strong> 4:30 PM</li>
    //           <li><strong class="text-white">Distance:</strong> 200 m swim + 5 km bike + 2 km run</li>
    //         </ul>
    //       </div>
    //     </div>
    //     <p class="text-sm text-gray-300"><strong class="text-white">Team Rules:</strong> Each team must consist of 2 or 3 family members. The entire course must be completed together—this is not a relay race.</p>
    //     <p class="text-sm font-medium text-white flex items-center gap-2"><span>🏆</span> <span><strong>Awards Ceremony:</strong> Following the completion of both events.</span></p>
    //   </div>`,
    // },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "10 Sept",
          title: "Friday",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "09:00 - 18:00",
              title: "Coming Soon",
              location: "",
            },
          ],
        },
        {
          id: "saturday",
          date: "11 Sept",
          title: "Saturday",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "09:00 - 18:00",
              title: "Coming Soon",
              location: "",
            },
          ],
        },
        {
          id: "sunday",
          date: "12  Sept",
          title: "Sunday",
          subtitle: "RACE DAY 3 - THE RUN",
          events: [
            {
              time: "09:00 - 18:00",
              title: "Coming Soon",
              location: "",
            },
          ],
        },
      ],
      importantNote: "",
    },
    locations: {
      description: "",
      experience: {
        image: lisboaExperienceImage,
        pois: [
          {
            icon: "Compass",
            title: "Explore a Lisbon",
            desc: "Discover Lisbon’s historic heart, from the charming streets of Alfama and Baixa to the iconic Belém district. Experience centuries of history, traditional architecture, and the vibrant atmosphere of Portugal’s capital.",
          },
          {
            icon: "Anchor",
            title: "COASTLINE & BEACHES",
            desc: "Enjoy Lisbon’s Atlantic coastline, with easy access to famous beaches such as Cascais, Carcavelos, and Costa da Caparica. Perfect for relaxation, outdoor activities, and family moments.",
          },
          {
            icon: "Utensils",
            title: "PORTUGUESE GASTRONOMY",
            desc: "Savor Portugal’s renowned cuisine, from fresh seafood and traditional dishes to the iconic Pastéis de Belém. Lisbon offers authentic flavors at every turn.",
          },
          {
            icon: "Palmtree",
            title: "CULTURE & LOCAL EXPERIENCES",
            desc: "Experience Lisbon through Fado, lively squares, riverside sunsets, local markets, and cultural attractions. A city full of unique experiences beyond race weekend.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "LIS Aeroporto",
          detail: "4 km",
          sub: "~10min",
          color: "from-blue-500/20",
        },
        {
          icon: "Track",
          title: "Metro & Train",
          detail: "ORIENTE STATION",
          sub: "2 min walk",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "ROAD ACCESS",
          detail: "A1 & A2",
          sub: "National & International Links ",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "LOCATION",
          detail: "PQ. DAS NAÇÕES",
          sub: "Lisbon",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: fotoResortLisboa,
        title: "Tivoli",
        description:
          "The Tivoli Oriente Lisboa Hotel is the official hotel of TRITON Lisboa, offering the best location for athletes and their families.",
        benefits: [
          "Close to airport",
          "Our staff hotel",
          "700 meters from race venue",
        ],
        buttonText: "Contact Us",
        whatsappLink: "https://www.nh-hotels.com/pt/hoteis/lisboa",
      },
    },
    afterMovie: {
      youtubeSrc: "uF-G6jTNDLQ?si=qfYeZlMsdkWxfshZ",
    },
    testimonial: {
      youtubeSrc: "",
      testimonials: [
        {
          avatar_url: "/images/atletas/viviane.jpeg",
          quote:
            "Quantas lições em um único final de semana. Foram 3 dias, 3 esportes, 3 humores e unimeras variações de sentimentos. No Triton 3 pude me testar, exercitar a paciência e também o carinho comigo mesma. ",
          author: "Viviane",
          company: "TechFlow",
          link_social: "https://www.instagram.com/viviwigand",
        },
        {
          avatar_url: "/images/atletas/elida.jpeg",
          quote:
            "Que fim de semana incrível! Obrigada Triton pela experiência única. Levo para casa uma recordação cheias de boas energias e momentos especiais...",
          author: "Elida",
          company: "TechFlow",
          link_social: "https://www.instagram.com/elidacordeiroo",
        },
        {
          avatar_url: "/images/atletas/bizarelo.jpeg",
          quote:
            "Que dia incrível e que dia forte! Obrigado TRITON pela prova top, segura e com visual fantástico",
          author: "Bizarelo",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bizarelocycling",
        },
      ],
    },
    partners: [
      {
        name: "Câmara Municipal de Lisboa",
        logo: "/images/eventos/lisboa-2026/partners/logo-camara-lisboa.png",
        url: "#",
      },
      {
        name: "Instituto Português do Desporto e Juventude",
        logo: "/images/eventos/lisboa-2026/partners/logo-instituto-portugues.png",
        url: "#",
      },
      {
        name: "Loff",
        logo: "/images/eventos/lisboa-2026/partners/logo-loff.png",
        url: "#",
      },
      {
        name: "Parque das Nações",
        logo: "/images/eventos/lisboa-2026/partners/logo-parque-nacoes.png",
        url: "#",
      },
      {
        name: "Snupe",
        logo: "/images/eventos/lisboa-2026/partners/logo-snupe.png",
        url: "#",
      },
      {
        name: "Tivoli",
        logo: "/images/eventos/lisboa-2026/partners/logo-tivoli.png",
        url: "#",
      },
    ],
  },
  "uae-2027": {
    id: "uae-2027",
    slug: "uae-2027",
    eventFormat: "triton1",
    title: "UAE",
    subtitle: "TRITON 1",
    location: "UAE",
    venue: "United Arab Emirates",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    status: "Planned",
    year: 2027,
    dateText: "MAY",
    fullDateText: "May, 2027",
    targetDate: "2027-05-01T08:00:00",
    language: "en",
    registrationLink: "#",
    hero: {
      backgroundImage: heroImg,
      logoImage: logoHero,
    },
    info: {
      title: "UAE Triton",
      subtitle: "The Desert Challenge",
      description: "Coming soon to the United Arab Emirates.",
    },
    scoring: {
      title: "GLOBAL POINTS",
      description: "Earn points for the global ranking.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: swimPicLisboa,
        title: "Natação",
        description: `
            <p>The swim takes place in Doca dos Olivais, a man-made lake located next to Lisbon’s iconic waterfront. Athletes enter the water from the Oceanário de Lisboa side, with the course positioned just a short distance from the transition area for a smooth race experience.</p>
            <br>
            <p>With calm, still waters and an average temperature of 18°C to 19°C (64°F–66°F), the venue offers excellent conditions for athletes. </p>
            <br>
            <p>The swim course is designed as a loop format</p>
            <ul class="list-disc pl-5 pt-4">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 3 laps</li>
            </ul>
            <br>
            <p>Waves are, SPRINT  first, MIDDLE second and LONG, third. The number of waves for each distance may vary according to the number of participants.</p>

          
            `,
        distances: [
          { label: "Sprint", val: "600m", p: 33 },
          { label: "Middle", val: "1200m", p: 66 },
          { label: "Long", val: "1800m", p: 100 },
        ],

        stravaIds: {
          sprint: "3442186454436027514",
          middle: "3442186454436027514",
          long: "3442186454436027514",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: bikePicLisboa,
        title: "Ciclismo",
        description: `
             <strong>100% CLOSED TO TRAFFIC</strong>
             <br><br>
            <p>One of the few urban triathlon bike courses in Lisbon that is fully closed to traffic, providing a safe and fast racing experience.</p>
            <p>The course is a 21.5 km multi-lap circuit:</p><br>
            <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
<p>Starting from Transition, athletes head north along Avenida D. João II before joining the IC2 highway. The course is predominantly flat and fast, featuring gentle rolling terrain and a gradual 1 km climb near the turnaround point.</p><br>
<p>A Bike Aid Station is located at the turnaround area and is accessible at the start of each new lap. Please note that littering is only permitted within the designated aid station zone and may result in disqualification if done elsewhere.</p>


            `,
        distances: [
          { label: "Sprint", val: "21.5km", p: 33 },
          { label: "Middle", val: "43km", p: 66 },
          { label: "Long", val: "86km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442190057377176544",
          middle: "3442190057377176544",
          long: "3442190057377176544",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: runPicLisboa,
        title: "Corrida",
        description: `
        <p>The run course starts from the Transition Zone and follows a flat, multi-lap route, creating an exciting and spectator-friendly atmosphere throughout the race.</p><br>

        <strong>The course is a 5 km multi-lap circuit:</strong><br><br>

        <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
        <p>Athletes will find one aid station approximately every 2.5 km, located near the midpoint of the course. One turnaround point is positioned near the iconic Vasco da Gama Bridge, one of the longest bridges in Europe, while the other is located closer to the Transition Zone.</p><br>
        <p>The Finish Line is located on Rossio dos Olivais, directly in front of Doca dos Olivais and the Vasco da Gama Mall, where the Recovery Zone awaits finishers.</p><br>
        
            `,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "20km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442184922483070074",
          middle: "3442184922483070074",
          long: "3442184922483070074",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "600m",
          bike: "21.5km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1200m",
          bike: "43km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1800m",
          bike: "86km",
          run: "20km",
        },
      ],
    },

    locations: {
      description:
        "Plan your trip to the United Arab Emirates. Discover local attractions, official accommodations, and transport options to make your TRITON UAE experience seamless and memorable.",
      experience: {
        image: touristCoast,
        pois: [],
      },
      logistics: [],
      resort: {
        image: fotoResort,
        title: "UAE Partner Hotel",
        description: "Official accommodation.",
        benefits: [],
        buttonText: "Contact Us",
        whatsappLink: "#",
      },
    },
    schedule: {
      title: "SCHEDULE",
      subtitle: "TBA",
      days: [],
      importantNote: "",
    },
    partners: [
      {
        name: "Prouder",
        logo: "/images/partners/prouder.png",
        url: "#",
      },
    ],
  },
  "ireland-2027": {
    id: "ireland-2027",
    slug: "ireland-2027",
    eventFormat: "triton1",
    title: "Ireland",
    subtitle: "TRITON 1",
    location: "Ireland",
    venue: "Ireland",
    country: "Ireland",
    flag: "🇮🇪",
    status: "Planned",
    year: 2027,
    dateText: "AUG",
    fullDateText: "August, 2027",
    targetDate: "2027-08-01T08:00:00",
    language: "en",
    registrationLink: "#",
    hero: {
      backgroundImage: heroImg,
      logoImage: logoHero,
    },
    info: {
      title: "Ireland Triton",
      subtitle: "The Emerald Isle Challenge",
      description: "Experience the rugged beauty of Ireland.",
    },
    scoring: {
      title: "GLOBAL POINTS",
      description: "Earn points for the global ranking.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: swimPicLisboa,
        title: "Natação",
        description: `
            <p>The swim takes place in Doca dos Olivais, a man-made lake located next to Lisbon’s iconic waterfront. Athletes enter the water from the Oceanário de Lisboa side, with the course positioned just a short distance from the transition area for a smooth race experience.</p>
            <br>
            <p>With calm, still waters and an average temperature of 18°C to 19°C (64°F–66°F), the venue offers excellent conditions for athletes. </p>
            <br>
            <p>The swim course is designed as a loop format</p>
            <ul class="list-disc pl-5 pt-4">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 3 laps</li>
            </ul>
            <br>
            <p>Waves are, SPRINT  first, MIDDLE second and LONG, third. The number of waves for each distance may vary according to the number of participants.</p>

          
            `,
        distances: [
          { label: "Sprint", val: "600m", p: 33 },
          { label: "Middle", val: "1200m", p: 66 },
          { label: "Long", val: "1800m", p: 100 },
        ],

        stravaIds: {
          sprint: "3442186454436027514",
          middle: "3442186454436027514",
          long: "3442186454436027514",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: bikePicLisboa,
        title: "Ciclismo",
        description: `
             <strong>100% CLOSED TO TRAFFIC</strong>
             <br><br>
            <p>One of the few urban triathlon bike courses in Lisbon that is fully closed to traffic, providing a safe and fast racing experience.</p>
            <p>The course is a 21.5 km multi-lap circuit:</p><br>
            <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
<p>Starting from Transition, athletes head north along Avenida D. João II before joining the IC2 highway. The course is predominantly flat and fast, featuring gentle rolling terrain and a gradual 1 km climb near the turnaround point.</p><br>
<p>A Bike Aid Station is located at the turnaround area and is accessible at the start of each new lap. Please note that littering is only permitted within the designated aid station zone and may result in disqualification if done elsewhere.</p>


            `,
        distances: [
          { label: "Sprint", val: "21.5km", p: 33 },
          { label: "Middle", val: "43km", p: 66 },
          { label: "Long", val: "86km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442190057377176544",
          middle: "3442190057377176544",
          long: "3442190057377176544",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: runPicLisboa,
        title: "Corrida",
        description: `
        <p>The run course starts from the Transition Zone and follows a flat, multi-lap route, creating an exciting and spectator-friendly atmosphere throughout the race.</p><br>

        <strong>The course is a 5 km multi-lap circuit:</strong><br><br>

        <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
        <p>Athletes will find one aid station approximately every 2.5 km, located near the midpoint of the course. One turnaround point is positioned near the iconic Vasco da Gama Bridge, one of the longest bridges in Europe, while the other is located closer to the Transition Zone.</p><br>
        <p>The Finish Line is located on Rossio dos Olivais, directly in front of Doca dos Olivais and the Vasco da Gama Mall, where the Recovery Zone awaits finishers.</p><br>
        
            `,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "20km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442184922483070074",
          middle: "3442184922483070074",
          long: "3442184922483070074",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "600m",
          bike: "21.5km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1200m",
          bike: "43km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1800m",
          bike: "86km",
          run: "20km",
        },
      ],
    },

    locations: {
      description:
        "Plan your trip to Ireland. Discover the rugged beauty of the Emerald Isle, official accommodations, and transport options to make your TRITON Ireland experience seamless and memorable.",
      experience: {
        image: touristCoast,
        pois: [],
      },
      logistics: [],
      resort: {
        image: fotoResort,
        title: "Ireland Partner Hotel",
        description: "Official accommodation.",
        benefits: [],
        buttonText: "Contact Us",
        whatsappLink: "#",
      },
    },
    schedule: {
      title: "SCHEDULE",
      subtitle: "TBA",
      days: [],
      importantNote: "",
    },
    partners: [
      {
        name: "Prouder",
        logo: "/images/partners/prouder.png",
        url: "#",
      },
    ],
  },
  "usa-2027": {
    id: "usa-2027",
    slug: "usa-2027",
    eventFormat: "triton1",
    title: "USA",
    subtitle: "TRITON 1",
    location: "USA",
    venue: "USA",
    country: "USA",
    flag: "🇺🇸",
    status: "Planned",
    year: 2027,
    dateText: "OCT",
    fullDateText: "October, 2027",
    targetDate: "2027-10-01T08:00:00",
    language: "en",
    registrationLink: "#",
    hero: {
      backgroundImage: heroImg,
      logoImage: logoHero,
    },
    info: {
      title: "USA Triton",
      subtitle: "The American Dream",
      description: "TRITON comes to the United States.",
    },
    scoring: {
      title: "GLOBAL POINTS",
      description: "Earn points for the global ranking.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "21 de Agosto (sexta)",
        startTime: "15:30",
        image: swimPicLisboa,
        title: "Natação",
        description: `
            <p>The swim takes place in Doca dos Olivais, a man-made lake located next to Lisbon’s iconic waterfront. Athletes enter the water from the Oceanário de Lisboa side, with the course positioned just a short distance from the transition area for a smooth race experience.</p>
            <br>
            <p>With calm, still waters and an average temperature of 18°C to 19°C (64°F–66°F), the venue offers excellent conditions for athletes. </p>
            <br>
            <p>The swim course is designed as a loop format</p>
            <ul class="list-disc pl-5 pt-4">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 3 laps</li>
            </ul>
            <br>
            <p>Waves are, SPRINT  first, MIDDLE second and LONG, third. The number of waves for each distance may vary according to the number of participants.</p>

          
            `,
        distances: [
          { label: "Sprint", val: "600m", p: 33 },
          { label: "Middle", val: "1200m", p: 66 },
          { label: "Long", val: "1800m", p: 100 },
        ],

        stravaIds: {
          sprint: "3442186454436027514",
          middle: "3442186454436027514",
          long: "3442186454436027514",
        },
      },
      bike: {
        day: "Dia 2",
        date: "22 de Agosto (sábado)",
        startTime: "08:00",
        image: bikePicLisboa,
        title: "Ciclismo",
        description: `
             <strong>100% CLOSED TO TRAFFIC</strong>
             <br><br>
            <p>One of the few urban triathlon bike courses in Lisbon that is fully closed to traffic, providing a safe and fast racing experience.</p>
            <p>The course is a 21.5 km multi-lap circuit:</p><br>
            <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
<p>Starting from Transition, athletes head north along Avenida D. João II before joining the IC2 highway. The course is predominantly flat and fast, featuring gentle rolling terrain and a gradual 1 km climb near the turnaround point.</p><br>
<p>A Bike Aid Station is located at the turnaround area and is accessible at the start of each new lap. Please note that littering is only permitted within the designated aid station zone and may result in disqualification if done elsewhere.</p>


            `,
        distances: [
          { label: "Sprint", val: "21.5km", p: 33 },
          { label: "Middle", val: "43km", p: 66 },
          { label: "Long", val: "86km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442190057377176544",
          middle: "3442190057377176544",
          long: "3442190057377176544",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 de Agosto (domingo)",
        startTime: "08:00",
        image: runPicLisboa,
        title: "Corrida",
        description: `
        <p>The run course starts from the Transition Zone and follows a flat, multi-lap route, creating an exciting and spectator-friendly atmosphere throughout the race.</p><br>

        <strong>The course is a 5 km multi-lap circuit:</strong><br><br>

        <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
        <p>Athletes will find one aid station approximately every 2.5 km, located near the midpoint of the course. One turnaround point is positioned near the iconic Vasco da Gama Bridge, one of the longest bridges in Europe, while the other is located closer to the Transition Zone.</p><br>
        <p>The Finish Line is located on Rossio dos Olivais, directly in front of Doca dos Olivais and the Vasco da Gama Mall, where the Recovery Zone awaits finishers.</p><br>
        
            `,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "20km", p: 100 },
        ],
        stravaIds: {
          sprint: "3442184922483070074",
          middle: "3442184922483070074",
          long: "3442184922483070074",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "600m",
          bike: "21.5km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1200m",
          bike: "43km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1800m",
          bike: "86km",
          run: "20km",
        },
      ],
    },

    locations: {
      description:
        "Plan your trip to the USA. Discover local attractions, official accommodations, and transport options to make your TRITON USA experience seamless and memorable.",
      experience: {
        image: touristCoast,
        pois: [],
      },
      logistics: [],
      resort: {
        image: fotoResort,
        title: "USA Partner Hotel",
        description: "Official accommodation.",
        benefits: [],
        buttonText: "Contact Us",
        whatsappLink: "#",
      },
    },
    schedule: {
      title: "SCHEDULE",
      subtitle: "TBA",
      days: [],
      importantNote: "",
    },
    partners: [
      {
        name: "Prouder",
        logo: "/images/partners/prouder.png",
        url: "#",
      },
    ],
  },
  "shijiazhuang-2027": {
    slug: "shijiazhuang-2027",
    language: "en",
    id: "shijiazhuang-2027",
    eventFormat: "triton3",
    title: "Shijiazhuang",
    subtitle: "TRITON 3",
    location: "Hutuo RIver Island ",
    venue: "Hutuo, RIver Island ",
    country: "China",
    flag: "🇨🇳",
    status: "Confirmed",
    year: 2027,
    dateText: "JUN 26 . 27",
    fullDateText: "June 26 . 27, 2027",
    targetDate: "2027-06-25T08:00:00",
    registrationStatus: "Hold",
    hero: {
      backgroundImage: heroImgShijiazhuang27,
      logoImage: logoShijiazhuang27,
    },
    registrationLink: "",
    info: {
      title: "Um formato inovador",
      subtitle: "Permita-se viver esse desafio",
      description:
        "TRITON 3 redefines traditional triathlon, delivering a game-changing experience for those ready to push their limits. Instead of packing all three disciplines into a single day, each sport becomes a standalone race across three or two consecutive days.This format demands far more than endurance. It challenges athletes to perform at the highest level day after day—where consistency, resilience, and strategy are pushed to the edge.",
    },
    scoring: {
      title: "An Innovative Scoring System",
      description:
        "TRITON 3 features an innovative scoring system that awards equal weight to all three disciplines. In the TRITON 3 format, the overall winner is the athlete with the lowest combined score across the racing days. The concept is simple: your finishing position in each race discipline equals your points (the higher you place, the fewer points you score). This model rewards consistency and all-around performance across swim, bike, and run. In addition, this stage awards points toward the TRITON World Series Global Ranking and serves as an official qualifier for the World Championship",
    },
    formats: {
      swim: {
        day: "Day 1",
        date: "Jun 26th (saturday)",
        startTime: "14:10",
        image: swimShijiazhuang27,
        title: "Swimming",
        description: `
          <p>The race weekend kicks off on Saturday with the opening swim stage in the calm waters of the Hutuo River. Starting from the Hutuo River Ecological Island entry point, athletes take to the water guided by the river breeze, framed by the Taihang Mountains behind them and an expansive blue-green ecological corridor ahead—a true test of balance, composure, and grit amidst nature.</p>
          <br>
          <p>The swim course follows a 700-meter triangular loop:</p>
          <br>
          <ul style="list-style-type: disc; padding-left: 20px;">
            <li><strong>SPRINT</strong> — 1 lap</li>
            <li><strong>MIDDLE</strong> — 2 laps</li>
            <li><strong>LONG</strong> — 3 laps</li>
          </ul>
          <br>
          <p>Swimmers will complete the designated number of laps around the marked buoys before heading into the exit chute to finish the stage.</p>
        `,
        distances: [
          { label: "Sprint", val: "700m", p: 33 },
          { label: "Middle", val: "1400m", p: 66 },
          { label: "Long", val: "2100m", p: 100 },
        ],

        stravaIds: {
          sprint: "",
          middle: "",
          long: "",
        },
      },
      bike: {
        day: "Day 2",
        date: "JUN 27th (sunday)",
        startTime: "07:00",
        image: bikeShijiazhuang27,
        title: "Cycling",
        description: `
          <p>The action continues on Sunday as the bike course kicks off the second day of racing. Set along the city’s scenic greenway, this course features a flat, fast-paced layout perfectly designed for athletes looking to push their limits and lock into a strong, aggressive rhythm.</p>
          <br>
          <p><strong>Course Breakdown:</strong></p>
          <br>
          <ul style="list-style-type: disc; padding-left: 20px;">
            <li><strong>SPRINT:</strong> Heading south from the Hutuo Island exit, athletes will merge onto the greenway's main vehicle lane until they reach the Xincheng Avenue exit. After a quick U-turn, the route brings you back along the dedicated cycling path straight into the transition area at Hutuo Island.</li><br>
            <li><strong>MIDDLE:</strong> Two-loop race following the exact layout of the SPRINT Distance route.</li><br>
            <li><strong>LONG:</strong> Starting from the Hutuo Island exit, athletes will tackle one massive, full loop around the city's greenway.</li>
          </ul>
          <br>
          <p><strong>⚠️ Rules:</strong> Please note that this is a draft-legal race. For safety and compliance, time-trial (TT) bikes and road bikes with clip-on aero extensions are <strong style="color: #c53030;">NOT allowed</strong>.</p>
        `,
        distances: [
          { label: "Sprint", val: "29km", p: 33 },
          { label: "Middle", val: "58km", p: 66 },
          { label: "Long", val: "90km", p: 100 },
        ],
        stravaIds: {
          sprint: "",
          middle: "",
          long: "",
        },
        details: [],
      },
      run: {
        day: "Day 2",
        date: "JUN 27th (sunday)",
        startTime: "10:00",
        image: runShijiazhuang27,
        title: "Corrida",
        description: `
          <p>The run is the final showdown. Set entirely within the beautiful Hutuo Ecological Island, this completely flat course is built for speed and designed for you to leave everything you have out on the course.</p>
          <br>
          <p><strong>Distances:</strong></p>
          <br>
          <ul style="list-style-type: disc; padding-left: 20px;">
            <li><strong>SPRINT:</strong> 6.5km</li>
            <li><strong>MIDDLE:</strong> 11km</li>
            <li><strong>LONG:</strong> 15.5km</li>
          </ul>
        `,
        distances: [
          { label: "Sprint", val: "6.5km", p: 33 },
          { label: "Middle", val: "11km", p: 66 },
          { label: "Long", val: "15.5km", p: 100 },
        ],
        stravaIds: {
          sprint: "",
          middle: "",
          long: "",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "700m",
          bike: "29km",
          run: "6.5km",
        },
        {
          name: "MIDDLE",
          swim: "1400m",
          bike: "58km",
          run: "11km",
        },
        {
          name: "LONG",
          swim: "2100m",
          bike: "90km",
          run: "15.5km",
        },
      ],
    },
    afterMovie: {
      youtubeSrc: "z7xHxVVnkjU?si=6GShK1msGCTy7LDH",
    },
    testimonial: {
      youtubeSrc: "https://www.youtube.com/embed/x0J6xM96QhQ",
      testimonials: [
        {
          avatar_url: "/images/atletas/viviane.jpeg",
          quote:
            "Quantas lições em um único final de semana. Foram 3 dias, 3 esportes, 3 humores e unimeras variações de sentimentos. No Triton 3 pude me testar, exercitar a paciência e também o carinho comigo mesma. ",
          author: "Viviane",
          company: "TechFlow",
          link_social: "https://www.instagram.com/viviwigand",
        },
        {
          avatar_url: "/images/atletas/elida.jpeg",
          quote:
            "Que fim de semana incrível! Obrigada Triton pela experiência única. Levo para casa uma recordação cheias de boas energias e momentos especiais...",
          author: "Elida",
          company: "TechFlow",
          link_social: "https://www.instagram.com/elidacordeiroo",
        },
        {
          avatar_url: "/images/atletas/bizarelo.jpeg",
          quote:
            "Que dia incrível e que dia forte! Obrigado TRITON pela prova top, segura e com visual fantástico",
          author: "Bizarelo",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bizarelocycling",
        },
      ],
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "JUN 25",
          title: "Friday",
          subtitle: "Registration & Briefing",
          events: [
            {
              time: "09:00 - 20:00",
              title: "Registration & Race Pack Collection Day",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "18:00",
              title: "Race Briefing",
              location: "Indoor Venue on Hutuo Island (TBC)",
            },
          ],
        },
        {
          id: "saturday",
          date: "JUN 26",
          title: "Saturday",
          subtitle: "Race Day (Swim, Junior Triathlon)",
          events: [
            {
              time: "08:00 - 18:00",
              title: "Registration & Athlete Check-in",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "10:00",
              title: "Junior Triathlon Start",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "12:00",
              title: "Junior Triathlon Awards Ceremony",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "12:30 - 14:00",
              title:
                "Preparation & Registration for Open Water Swim & Triathlon",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "14:00",
              title: "Open Water Swim Start",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "14:10",
              title: "Rolling Start for Long, Middle, and Sprint  (Swim)",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "14:40 - 15:50",
              title: "Swim Stage Awards Ceremony",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "15:50",
              title: "Swim Course Cut-off",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "19:00",
              title: "10km Open Water Swim Cut-off",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "08:00 - 20:00",
              title: "Triathlon Carnival (Sports Expo)",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
          ],
        },
        {
          id: "sunday",
          date: "JUN 27",
          title: "Sunday",
          subtitle: "Race Day (Bike, Run)",
          events: [
            {
              time: "05:00",
              title: "Breakfast Service Begins",
              location: "All Partner Hotels",
            },
            {
              time: "05:30 - 20:00",
              title: "Shuttle Bus Service to Transition Area Opens",
              location: "All Partner Hotels",
            },
            {
              time: "07:00",
              title: "Bike Stage Start",
              location: "Hutuo Island Entrance",
            },
            {
              time: "10:00",
              title: "Rolling Start for Run",
              location: "Hutuo Island Entrance",
            },
            {
              time: "10:00 - 20:00",
              title: "Triathlon Carnival (Sports Expo)",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
            {
              time: "12:00",
              title: "Bike Course Cut-off",
              location: "City Greenway",
            },
            {
              time: "12:30",
              title: "Bike Course Reopens",
              location: "City Greenway",
            },
            {
              time: "12:30",
              title: "Run Course Cut-off",
              location: "Hutuo Island",
            },
            {
              time: "12:00 - 14:00",
              title: "Run Stage & Overall Triathlon Awards Ceremony",
              location: "Yellow Duck Plaza, Hutuo Island",
            },
          ],
        },
      ],
      importantNote:
        "All times are subject to change without notice due to unforeseen circumstances. Start times and order may also be adjusted. We recommend following the schedule regularly to stay updated on any last-minute changes.",
    },
    locations: {
      description:
        "O TRITON Rio 26 acontece em Mangaratiba, um destino que combina o melhor da Serra do Mar com a Costa Verde. Planeje sua viagem, escolha seu hotel parceiro e prepare-se para uma experiência que vai além da competição.",
      experience: {
        image: poisShijiazhuang27,
        pois: [
          {
            icon: "Compass",
            title: "EXPLORE HUTUO ECOLOGICAL ISLAND",
            desc: "Find peace in this unique natural sanctuary. Enjoy scenic eco-trails, gentle river breezes, and the tranquil charm of the Hutuo River.",
          },
          {
            icon: "Anchor",
            title: "RIVERSIDE & NATURE",
            desc: "Stroll along scenic, tree-lined promenades and expansive parks. It’s the perfect spot to relax and take in beautiful riverside views against the stunning Taihang Mountains.",
          },
          {
            icon: "Utensils",
            title: "LOCAL CULINARY FLAVORS",
            desc: "Taste the region's authentic flavors. Savor traditional dishes celebrated for their fresh, premium ingredients and time-honored preparation.",
          },
          {
            icon: "Palmtree",
            title: "CULTURE & HERITAGE",
            desc: "Immerse yourself in a rich cultural heritage. Experience centuries of history, traditional architecture, and warm local hospitality for a truly welcoming stay.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "SJW Airport",
          detail: "20 km",
          sub: "~30min",
          color: "from-blue-500/20",
        },
        {
          icon: "Navigation",
          title: "Shijiazhuang Station",
          detail: "Railway",
          sub: "~40min",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "Access",
          detail: "EXPY G4",
          sub: "Beijing Connection",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "Location",
          detail: "Shijiazhuang",
          sub: "Hutuo Eco Island",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: poisShijiazhuang27,
        title: "Coming Soon",
        description:
          "We will soon announce our official partner hotel with special conditions and exclusive rates for you and your family during the event.",
        benefits: [],
        buttonText: "Coming Soon",
        whatsappLink: "",
      },
    },
    partners: [],
  },
};

export const WORLDFINALS_DATA_MAP: Record<string, EventData> = {
  "2027": {
    id: "world-final-2027",
    slug: "world-final-2027",
    eventFormat: "triton1",
    title: "World Final",
    subtitle: "TRITON 1",
    location: "Henley on Thames",
    venue: "Henley on Thames",
    country: "England",
    flag: "",
    status: "Confirmed",
    year: 2027,
    dateText: "SEP 26",
    fullDateText: "Sep 26, 2027",
    targetDate: "2027-09-26T08:00:00",
    language: "en",
    registrationLink: "",
    registrationStatus: "Hold",
    hero: {
      backgroundImage: heroImgWorldFinals27,
      logoImage: logoLisboa,
    },
    info: {
      title: "Lisbon Triton",
      subtitle: "Race in the heart of Portugal",
      description:
        "Experience the beautiful coast of Lisbon in this epic TRITON 1 event.",
    },
    scoring: {
      title: "GLOBAL POINTS",
      description: "Earn points for the global ranking.",
    },
    formats: {
      swim: {
        day: "Dia 1",
        date: "9 Sept",
        startTime: "15:30",
        image: swimPicLisboa,
        title: "Natação",
        description: `
            <p>The swim takes place in Doca dos Olivais, a man-made lake located next to Lisbon’s iconic waterfront. Athletes enter the water from the Oceanário de Lisboa side, with the course positioned just a short distance from the transition area for a smooth race experience.</p>
            <br>
            <p>With calm, still waters and an average temperature of 18°C to 19°C (64°F–66°F), the venue offers excellent conditions for athletes. </p>
            <br>
            <p>The swim course is designed as a loop format</p>
            <ul class="list-disc pl-5 pt-4">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 3 laps</li>
            </ul>
            <br>
            <p>Waves are, SPRINT  first, MIDDLE second and LONG, third. The number of waves for each distance may vary according to the number of participants.</p>

          
            `,
        distances: [
          { label: "Sprint", val: "600m", p: 33 },
          { label: "Middle", val: "1200m", p: 66 },
          { label: "Long", val: "1800m", p: 100 },
        ],

        stravaIds: {
          sprint: "",
          middle: "",
          long: "",
        },
      },
      bike: {
        day: "Dia 2",
        date: "10 Sept",
        startTime: "08:00",
        image: bikePicLisboa,
        title: "Ciclismo",
        description: `
             <strong>100% CLOSED TO TRAFFIC</strong>
             <br><br>
            <p>One of the few urban triathlon bike courses in Lisbon that is fully closed to traffic, providing a safe and fast racing experience.</p>
            <p>The course is a 21.5 km multi-lap circuit:</p><br>
            <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
<p>Starting from Transition, athletes head north along Avenida D. João II before joining the IC2 highway. The course is predominantly flat and fast, featuring gentle rolling terrain and a gradual 1 km climb near the turnaround point.</p><br>
<p>A Bike Aid Station is located at the turnaround area and is accessible at the start of each new lap. Please note that littering is only permitted within the designated aid station zone and may result in disqualification if done elsewhere.</p>`,
        distances: [
          { label: "Sprint", val: "21.5km", p: 33 },
          { label: "Middle", val: "43km", p: 66 },
          { label: "Long", val: "86km", p: 100 },
        ],
        stravaIds: {
          sprint: "",
          middle: "",
          long: "",
        },
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "11 Sept",
        startTime: "08:00",
        image: runPicLisboa,
        title: "Corrida",
        description: `
        <p>The run course starts from the Transition Zone and follows a flat, multi-lap route, creating an exciting and spectator-friendly atmosphere throughout the race.</p><br>
        <strong>The course is a 5 km multi-lap circuit:</strong><br><br>
        <ul class="list-disc pl-5">
                <li>SPRINT — 1 lap</li>
                <li>MIDDLE — 2 laps</li>
                <li>LONG — 4 laps</li>
            </ul>
            <br>
        <p>Athletes will find one aid station approximately every 2.5 km, located near the midpoint of the course. One turnaround point is positioned near the iconic Vasco da Gama Bridge, one of the longest bridges in Europe, while the other is located closer to the Transition Zone.</p><br>
        <p>The Finish Line is located on Rossio dos Olivais, directly in front of Doca dos Olivais and the Vasco da Gama Mall, where the Recovery Zone awaits finishers.</p>
        <br>
        `,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "20km", p: 100 },
        ],
        stravaIds: {
          sprint: "",
          middle: "",
          long: "",
        },
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "600m",
          bike: "21.5km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1200m",
          bike: "43km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "1800m",
          bike: "86km",
          run: "20km",
        },
      ],
    },

    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "9 Sept",
          title: "Friday",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "09:00 - 18:00",
              title: "Coming Soon",
              location: "",
            },
          ],
        },
        {
          id: "saturday",
          date: "10 Sept",
          title: "Saturday",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "09:00 - 18:00",
              title: "Coming Soon",
              location: "",
            },
          ],
        },
        {
          id: "sunday",
          date: "11 Sept",
          title: "Sunday",
          subtitle: "RACE DAY 3 - THE RUN",
          events: [
            {
              time: "09:00 - 18:00",
              title: "Coming Soon",
              location: "",
            },
          ],
        },
      ],
      importantNote: "",
    },
    locations: {
      description: "",
      experience: {
        image: poisWorldFinals27,
        pois: [
          {
            icon: "Compass",
            title: "EXPLORE THE SCENIC RIVER THAMES",
            desc: "Find peace along this iconic waterway. Enjoy gentle river breezes, historic bridges, and the tranquil charm of Henley’s famous riverside paths.",
          },
          {
            icon: "Anchor",
            title: "RIVERSIDE & NATURE",
            desc: "Stroll along tree-lined promenades, expansive meadows, and the beautiful Chiltern Hills. It’s the perfect spot to relax and take in stunning views of boats and wildlife.",
          },
          {
            icon: "Utensils",
            title: "LOCAL CULINARY FLAVORS",
            desc: "Taste the town's vibrant food scene. Savor traditional dishes in historic pubs, cozy riverside cafes, and award-winning restaurants using fresh British produce.",
          },
          {
            icon: "Palmtree",
            title: "CULTURE & HERITAGE",
            desc: "Immerse yourself in centuries of history. Experience the home of the world-famous Henley Royal Regatta, historic Georgian architecture, and the River & Rowing Museum.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "LONDON HEATHROW (LHR)",
          detail: "23 MILES / 37 KM",
          sub: "~35 min drive / direct international flights",
          color: "from-blue-500/20",
        },
        {
          icon: "Train",
          title: "RAIL & ELIZABETH LINE",
          detail: "HENLEY-ON-THAMES STATION",
          sub: "GWR connection / ~45 min to London",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "ROAD ACCESS",
          detail: "M4 & M40 MOTORWAYS",
          sub: "Via A404 / Fast links to London & Oxford",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "RACE VENUE",
          detail: "HENLEY-ON-THAMES",
          sub: "River Thames, Oxfordshire, UK",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: poisWorldFinals27,
        title: "Coming Soon",
        description:
          "We will soon announce our official partner hotel with special conditions and exclusive rates for you and your family during the event in Henley-on-Thames.",
        benefits: [],
        buttonText: "Coming Soon",
        whatsappLink: "",
      },
    },
    afterMovie: {
      youtubeSrc: "",
    },
    testimonial: {
      youtubeSrc: "",
      testimonials: [
        {
          avatar_url: "/images/atletas/viviane.jpeg",
          quote:
            "Quantas lições em um único final de semana. Foram 3 dias, 3 esportes, 3 humores e unimeras variações de sentimentos. No Triton 3 pude me testar, exercitar a paciência e também o carinho comigo mesma. ",
          author: "Viviane",
          company: "TechFlow",
          link_social: "https://www.instagram.com/viviwigand",
        },
        {
          avatar_url: "/images/atletas/elida.jpeg",
          quote:
            "Que fim de semana incrível! Obrigada Triton pela experiência única. Levo para casa uma recordação cheias de boas energias e momentos especiais...",
          author: "Elida",
          company: "TechFlow",
          link_social: "https://www.instagram.com/elidacordeiroo",
        },
        {
          avatar_url: "/images/atletas/bizarelo.jpeg",
          quote:
            "Que dia incrível e que dia forte! Obrigado TRITON pela prova top, segura e com visual fantástico",
          author: "Bizarelo",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bizarelocycling",
        },
      ],
    },
    partners: [
      {
        name: "Câmara Municipal de Lisboa",
        logo: "/images/eventos/lisboa-2026/partners/logo-camara-lisboa.png",
        url: "#",
      },
      {
        name: "Instituto Português do Desporto e Juventude",
        logo: "/images/eventos/lisboa-2026/partners/logo-instituto-portugues.png",
        url: "#",
      },
      {
        name: "Loff",
        logo: "/images/eventos/lisboa-2026/partners/logo-loff.png",
        url: "#",
      },
      {
        name: "Parque das Nações",
        logo: "/images/eventos/lisboa-2026/partners/logo-parque-nacoes.png",
        url: "#",
      },
      {
        name: "Snupe",
        logo: "/images/eventos/lisboa-2026/partners/logo-snupe.png",
        url: "#",
      },
      {
        name: "Tivoli",
        logo: "/images/eventos/lisboa-2026/partners/logo-tivoli.png",
        url: "#",
      },
    ],
  },
};

export const PREVIEW_DATA_MAP: Record<string, EventData> = {
  "rio-2027": {
    slug: "rio-2027",
    language: "pt-BR",
    id: "rio-2027",
    eventFormat: "triton1",
    title: "Rio de Janeiro",
    subtitle: "TRITON 1",
    location: "Rio de Janeiro",
    venue: "Aterro do Flamengo",
    country: "Brazil",
    flag: "🇧🇷",
    status: "Confirmed",
    year: 2027,
    dateText: "JUN 20",
    fullDateText: "20 Jun, 2027",
    targetDate: "2027-06-20T08:00:00",
    isEventOn: false,
    registrationStatus: "Hold",
    hero: {
      backgroundImage: heroImgRio27,
      logoImage: logoRio27,
    },
    registrationLink:
      "https://www.ticketsports.com.br/e/triton-3-rio-de-janeiro-2026-74526",

    formats: {
      swim: {
        day: "Dia 1",
        date: "21 Ago (sexta)",
        startTime: "15:30",
        image: swimPicRio27,
        title: "Natação",
        description: `
            <p>Estamos trabalhando para preparar um percurso incrível para você, pensado para proporcionar uma experiência desafiadora, segura e inesquecível.</p>
            <br>
            <p>Em breve, divulgaremos todos os detalhes do percurso de natação, para que você planeje seus treinos e chegue à prova
             preparado para entregar o seu melhor!</p>
          <br>
            <p>As distâncias indicadas ao lado podem sofrer alterações. <br><br><strong>Fique atento as nossas atualizações e prepare-se para viver 
            mais uma grande experiência TRITON!</strong>
            `,
        distances: [
          { label: "Sprint", val: "750m", p: 33 },
          { label: "Middle", val: "1500m", p: 66 },
          { label: "Long", val: "2250m", p: 100 },
        ],
      },
      bike: {
        day: "Dia 2",
        date: "22 Ago (sábado)",
        startTime: "08:00",
        image: bikePic,
        title: "Ciclismo",
        description: `
          <p>Estamos trabalhando para preparar um percurso incrível para você, pensado para proporcionar uma experiência
           desafiadora, segura e inesquecível.</p>
            <br>
            <p>Em breve, divulgaremos todos os detalhes do percurso de ciclismo, para que você planeje seus treinos e chegue à prova
             preparado para entregar o seu melhor!</p>
          <br>
            <p>As distâncias indicadas ao lado podem sofrer alterações. <br><br><strong>Fique atento as nossas atualizações e prepare-se para viver 
            mais uma grande experiência TRITON!</strong>
        `,
        distances: [
          { label: "Sprint", val: "20km", p: 33 },
          { label: "Middle", val: "40km", p: 66 },
          { label: "Long", val: "60km", p: 100 },
        ],
        details: [
          "Retorno Sprint: ~4,5 km após Macundu",
          "Hidratação Middle & Long: ~10 km após Macundu",
          "Retorno Middle & Long (Rio Claro): ~7,5 km após o ponto de hidratação",
          "Chegada: ~3 km após Macundu (sentido Mangaratiba)",
          "Descida neutralizada: ~14 km",
          "Vácuo liberado (Proibido bike de TT)",
        ],
      },
      run: {
        day: "Dia 3",
        date: "23 Ago (domingo)",
        startTime: "08:00",
        image: runPic,
        title: "Corrida",
        description: `<p>Estamos trabalhando para preparar um percurso incrível para você, pensado para proporcionar uma experiência desafiadora, segura e inesquecível.</p>
            <br>
            <p>Em breve, divulgaremos todos os detalhes do percurso de corrida, para que você planeje seus treinos 
            e chegue à prova
             preparado para entregar o seu melhor!</p>
          <br>
            <p>As distâncias indicadas ao lado podem sofrer alterações. <br><br><strong>Fique atento as nossas atualizações e prepare-se para viver 
            mais uma grande experiência TRITON!</strong>`,
        distances: [
          { label: "Sprint", val: "5km", p: 33 },
          { label: "Middle", val: "10km", p: 66 },
          { label: "Long", val: "15km", p: 100 },
        ],
      },
      distanceTable: [
        {
          name: "SPRINT",
          swim: "750m",
          bike: "20km",
          run: "5km",
        },
        {
          name: "MIDDLE",
          swim: "1500m",
          bike: "40km",
          run: "10km",
        },
        {
          name: "LONG",
          swim: "2250m",
          bike: "60km",
          run: "15km",
        },
      ],
    },
    afterMovie: {
      youtubeSrc: "xmdRgPahpjA?si=vf06ZayGhkjGq97X",
    },
    testimonial: {
      youtubeSrc:
        "https://www.youtube.com/embed/YVnYtrSNPhk?si=TvUMsKfI2kL7NBSD",
      testimonials: [
        {
          avatar_url: "/images/atletas/viviane.jpeg",
          quote:
            "Quantas lições em um único final de semana. Foram 3 dias, 3 esportes, 3 humores e unimeras variações de sentimentos. No Triton 3 pude me testar, exercitar a paciência e também o carinho comigo mesma. ",
          author: "Viviane",
          company: "TechFlow",
          link_social: "https://www.instagram.com/viviwigand",
        },
        {
          avatar_url: "/images/atletas/elida.jpeg",
          quote:
            "Que fim de semana incrível! Obrigada Triton pela experiência única. Levo para casa uma recordação cheias de boas energias e momentos especiais...",
          author: "Elida",
          company: "TechFlow",
          link_social: "https://www.instagram.com/elidacordeiroo",
        },
        {
          avatar_url: "/images/atletas/bizarelo.jpeg",
          quote:
            "Que dia incrível e que dia forte! Obrigado TRITON pela prova top, segura e com visual fantástico",
          author: "Bizarelo",
          company: "TechFlow",
          link_social: "https://www.instagram.com/bizarelocycling",
        },
      ],
    },
    schedule: {
      title: "AGENDA",
      subtitle: "Planning your journey",
      days: [
        {
          id: "friday",
          date: "19 Jun",
          title: "Sexta-feira",
          subtitle: "RACE DAY 1 - THE SWIM",
          events: [
            {
              time: "06:00 – 18:00",
              title: "Entrega de Kits",
              location: "A Confirmar",
            },
          ],
        },
        {
          id: "saturday",
          date: "20 Jun",
          title: "Sábado",
          subtitle: "RACE DAY 2 – THE BIKE",
          events: [
            {
              time: "06:00 – 18:00",
              title: "Realização da Prova",
              location: "A Confirmar",
            },
          ],
        },
      ],
      importantNote:
        "Todos os horários estão sujeitos a alteração sem aviso prévio devido a circunstâncias imprevistas. Os horários e a ordem de largada também poderão ser ajustados. Recomendamos acompanhar a programação regularmente para se manter atualizado sobre possíveis mudanças de última hora.",
    },
    locations: {
      description:
        "O TRITON Rio de Janeiro acontece no icônico Aterro do Flamengo, combinando o cenário inconfundível da Baía de Guanabara e do Pão de Açúcar com a energia única da Cidade Maravilhosa. Planeje sua viagem e prepare-se para uma experiência que vai além da competição.",
      experience: {
        image: experiencePic,
        pois: [
          {
            icon: "Compass",
            title: "Pão de Açúcar & Corcovado",
            desc: "Visite os cartões-postais mais famosos do mundo a poucos minutos da arena da prova, com vistas panorâmicas inesquecíveis da Cidade Maravilhosa.",
          },
          {
            icon: "Anchor",
            title: "Orla & Praias da Zona Sul",
            desc: "Aproveite a energia vibrante de Copacabana, Ipanema e Leblon, perfeitas para relaxar antes ou depois da prova e curtir o estilo de vida carioca.",
          },
          {
            icon: "Utensils",
            title: "Gastronomia Carioca",
            desc: "Dos clássicos botequins da Lapa e Santa Teresa aos restaurantes renomados do Leblon e Botafogo, saboreie o melhor da culinária da capital fluminense.",
          },
          {
            icon: "Palmtree",
            title: "Parque do Flamengo & MAM",
            desc: "Desfrute dos jardins de Burle Marx ao longo do Aterro, visite o Museu de Arte Moderna (MAM) e viva uma fusão única entre esporte, cultura e natureza.",
          },
        ],
      },
      logistics: [
        {
          icon: "Plane",
          title: "SDU Aeroporto",
          detail: "3 km",
          sub: "~8 min",
          color: "from-blue-500/20",
        },
        {
          icon: "Plane",
          title: "GIG Aeroporto",
          detail: "19 km",
          sub: "~25 min",
          color: "from-green-500/20",
        },
        {
          icon: "Car",
          title: "Acesso",
          detail: "Metrô & Vias",
          sub: "Estações Glória e Catete",
          color: "from-purple-500/20",
        },
        {
          icon: "MapPin",
          title: "Localização",
          detail: "Aterro do Flamengo",
          sub: "Rio de Janeiro, RJ",
          color: "from-red-500/20",
        },
      ],
      resort: {
        image: hotelRio27,
        title: "Hotel a Confirmar",
        description:
          "Estamos definindo o hotel oficial do evento com tarifas negociadas e benefícios exclusivos para atletas TRITON e seus acompanhantes.",
        benefits: [
          "Tarifas especiais para atletas",
          "Localização privilegiada na Zona Sul",
          "Divulgação em breve com condições exclusivas",
        ],
        buttonText: "Em Breve",
        whatsappLink: "#",
      },
    },
  },
};

export const PAST_EVENTS: PastEvent[] = [
  {
    eventFormat: "triton1",
    name: "Salvador",
    year: 2026,
    slug: "salvador-2026",
    startList:
      "https://api.raceresult.com/371805/RQDKNSO0GU02BW4IF4X1G7AF12S073FW",
    results:
      "https://api.raceresult.com/371805/I1A3GZBAEEXJRDFAO8SHEAV1H11X4UZ6",
  },
  {
    eventFormat: "triton1",
    name: "Portimão",
    year: 2022,
    slug: "portimao-2022",
    startList:
      "https://api.raceresult.com/391757/AOGOXB8CKCWGHNE3BLXF2H00YR8YQ330",
    results:
      "https://api.raceresult.com/391757/BCIG1MZ4X0FB6Y7H1IBU7AHGPZLOMP1W",
  },
  {
    eventFormat: "triton1",
    name: "Portimão",
    year: 2023,
    slug: "portimao-2023",
    startList:
      "https://api.raceresult.com/391757/6OXP3U59ZWG657YXJQRXMG9KJNNWBWLG",
    results:
      "https://api.raceresult.com/391757/0MM6R3PVU35DALD2LAQACJ021RAFLYVK",
  },
  {
    eventFormat: "triton1",
    name: "Lisboa",
    year: 2023,
    slug: "lisboa-2023",
    startList:
      "https://api.raceresult.com/391757/SM01QXI1IOJO4MHFALSEDYYY3S475Y22",
    results:
      "https://api.raceresult.com/391757/IJWTVQCCXTQCKWA9N4JLZ7JGL5INMMQ8",
  },
  {
    eventFormat: "triton1",
    name: "Lisboa",
    year: 2024,
    slug: "lisboa-2024",
    startList:
      "https://api.raceresult.com/393982/AOGOXB8CKCWGHNE3BLXF2H00YR8YQ330",
    results:
      "https://api.raceresult.com/393982/BCIG1MZ4X0FB6Y7H1IBU7AHGPZLOMP1W",
  },
  {
    eventFormat: "triton1",
    name: "Rio de Janeiro",
    year: 2024,
    slug: "rio-de-janeiro-2024",
    startList:
      "https://api.raceresult.com/393982/6OXP3U59ZWG657YXJQRXMG9KJNNWBWLG",
    results:
      "https://api.raceresult.com/393982/0MM6R3PVU35DALD2LAQACJ021RAFLYVK",
  },
  {
    eventFormat: "triton1",
    name: "Salvador",
    year: 2024,
    slug: "salvador-2024",
    startList:
      "https://api.raceresult.com/393982/NO4KQ4QZSVRKWT4141F7PKVSCO6I4VZ7",
    results:
      "https://api.raceresult.com/393982/QM08IZQDSJMC00E0PSVSCY4ATSL7EDW2",
  },
  {
    eventFormat: "triton1",
    name: "Salvador",
    year: 2025,
    slug: "salvador-2025",
    startList:
      "https://api.raceresult.com/394163/AOGOXB8CKCWGHNE3BLXF2H00YR8YQ330",
    results:
      "https://api.raceresult.com/394163/BCIG1MZ4X0FB6Y7H1IBU7AHGPZLOMP1W",
  },
  {
    eventFormat: "triton3",
    name: "Rio de Janeiro",
    year: 2025,
    slug: "rio-de-janeiro-2025",
    startList:
      "https://api.raceresult.com/394163/6OXP3U59ZWG657YXJQRXMG9KJNNWBWLG",
    results:
      "https://api.raceresult.com/394163/0MM6R3PVU35DALD2LAQACJ021RAFLYVK",
  },
  {
    eventFormat: "triton1",
    name: "Lisboa",
    year: 2025,
    slug: "lisboa-2025",
    startList:
      "https://api.raceresult.com/358558/7Y8TL27JUPEYJU1PEX5V9XPQR8642FE9",
    results:
      "https://api.raceresult.com/358558/K88YJLRWDKKMM864MK4NGY58UPZTQ2RG",
  },
  {
    eventFormat: "triton1",
    name: "Portimão",
    year: 2025,
    slug: "portimao-2025",
    startList:
      "https://api.raceresult.com/362673/507LIWI3TAGV809R53S442M8CTU25MJQ",
    results:
      "https://api.raceresult.com/362673/BC9WES9T0B422JUHYB1X7DX40NYQXE4T",
  },
];

export const onHold = PREVIEW_DATA_MAP;
