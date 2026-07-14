import { motion } from "framer-motion";
import { Trophy, Star, ShieldCheck, Award } from "lucide-react";

type AwardItem = {
  year: string;
  title: string;
  organization: string;
  icon: typeof Trophy;
  desc: string;
  image: string;
  imagePosition?: string;
  imageScale?: number;
  /** Nudge image up (e.g. "-4%") to hide top padding in the source file */
  imageTranslateY?: string;
};

const awards: AwardItem[] = [
  {
    year: "2024",
    title: "Best Premium Residential Project",
    organization: "National Real Estate Excellence Awards",
    icon: Trophy,
    desc: "Awarded for outstanding architectural design and sustainable execution at Green Valley Residences — a landmark development redefining luxury living in central India.",
    image: "/award1.jpg",
    imagePosition: "center center",
  },
  {
    year: "2023",
    title: "Infrastructure Development Firm of the Year",
    organization: "Construction Week India",
    icon: Star,
    desc: "Recognized for the timely and precise completion of complex highway and bridge projects across multiple states, setting new benchmarks in infrastructure delivery.",
    image: "/award2.jpg",
    imagePosition: "center center",
  },
  {
    year: "2022",
    title: "Excellence in Safety Standards",
    organization: "Safety Council of India",
    icon: ShieldCheck,
    desc: "Honored for maintaining flawless zero-incident records across all major construction sites, demonstrating an unwavering commitment to worker safety and site excellence.",
    image: "/award3.jpg",
    imagePosition: "center 60%",
    imageScale: 1.23,
    imageTranslateY: "11%",
  },
  {
    year: "2021",
    title: "Emerging Developer of the Year",
    organization: "Property Awards Asia",
    icon: Award,
    desc: "Celebrated for AGRICORE's rapid ascent and consistent quality delivery in the premium real estate segment, earning national recognition within just a few years of inception.",
    image: "/award4.jpg",
    imagePosition: "center center",
  },
];

function AwardImage({ award }: { award: AwardItem }) {
  const scale = award.imageScale ?? 1;
  const objectPosition = award.imagePosition ?? "center center";
  const translateY = award.imageTranslateY;
  const needsFillBoost = scale !== 1 || Boolean(translateY);

  return (
    <div
      className="relative w-full overflow-hidden bg-primary/5 rounded-[inherit]"
      style={{ height: 320 }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{
          transform:
            scale !== 1 || translateY
              ? `translateY(${translateY ?? "0"}) scale(${scale})`
              : undefined,
          transformOrigin: "center center",
        }}
      >
        <img
          src={award.image}
          alt={award.title}
          className={
            needsFillBoost
              ? "min-h-full min-w-full h-[118%] w-[118%] max-w-none shrink-0 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              : "h-full w-full min-h-full min-w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          }
          style={{ objectPosition }}
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function Awards() {
  return (
    <div className="w-full pt-20 min-h-screen">

      {/* Hero */}
      <section className="relative py-28 px-4 overflow-hidden">
        <img
          src="/awards-bg.png"
          alt="Construction Site"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(rgba(26,61,102,0.48), rgba(26,61,102,0.58))",
          }}
        />
        <div className="relative z-10 container mx-auto text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Recognition</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">Awards & Accolades</h1>
            <p className="text-lg md:text-xl text-[#E2E8F0] leading-relaxed">
              Our commitment to excellence has been consistently recognized by industry leaders and esteemed organizations across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Awards — alternating image / text layout */}
      <section className="py-24 px-4 bg-[#eef3f9]">
        <div className="container mx-auto max-w-5xl space-y-20">
          {awards.map((award, index) => {
            const isEven = index % 2 === 0;
            const ImageCard = (
              <motion.div
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="w-full md:w-1/2 shrink-0"
              >
                <div className="relative overflow-hidden shadow-[0_12px_40px_rgba(26,61,102,0.1)] hover:shadow-[0_18px_50px_rgba(212,175,55,0.22)] hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group rounded-[24px]">
                  <AwardImage award={award} />
                  {/* Subtle gold border overlay */}
                  <div className="absolute inset-0 rounded-[24px] ring-1 ring-secondary/30 pointer-events-none" />
                </div>
              </motion.div>
            );

            const TextBlock = (
              <motion.div
                initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
                className={`w-full md:w-1/2 flex flex-col justify-center ${isEven ? 'md:pl-12' : 'md:pr-12'}`}
              >
                {/* Year + Icon */}
                <div className="flex items-center gap-3 mb-4">
                  <award.icon className="w-6 h-6 text-secondary" />
                  <span className="text-4xl font-serif font-bold text-secondary/70 leading-none">{award.year}</span>
                </div>
                {/* Divider */}
                <div className="h-px w-12 bg-secondary/50 mb-6" />
                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-3 leading-snug">
                  {award.title}
                </h2>
                {/* Organization */}
                <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-4">
                  {award.organization}
                </p>
                {/* Description */}
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  {award.desc}
                </p>
              </motion.div>
            );

            return (
              <div
                key={index}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-stretch gap-8 md:gap-12`}
              >
                {ImageCard}
                {TextBlock}
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured in */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-sm font-semibold tracking-widest text-muted-foreground uppercase mb-10">Trusted & Featured By</h3>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-serif font-bold text-primary">Construction Week</div>
            <div className="text-2xl font-serif font-bold text-primary">Property Today</div>
            <div className="text-2xl font-serif font-bold text-primary">Infra India</div>
            <div className="text-2xl font-serif font-bold text-primary">Economic Times</div>
          </div>
        </div>
      </section>
    </div>
  );
}
