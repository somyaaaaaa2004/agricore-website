import { motion } from "framer-motion";
import { Trophy, Star, ShieldCheck, Award } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const awards = [
  {
    year: "2024",
    title: "Best Premium Residential Project",
    organization: "National Real Estate Excellence Awards",
    icon: Trophy,
    desc: "Awarded for outstanding architectural design and sustainable execution at Green Valley Residences.",
    image: "/award1.jpg"
  },
  {
    year: "2023",
    title: "Infrastructure Development Firm of the Year",
    organization: "Construction Week India",
    icon: Star,
    desc: "Recognized for timely completion of complex highway and bridge projects across multiple states.",
    image: "/award2.jpg"
  },
  {
    year: "2022",
    title: "Excellence in Safety Standards",
    organization: "Safety Council of India",
    icon: ShieldCheck,
    desc: "Honored for maintaining zero-incident records across all major construction sites.",
    image: "/award3.jpg"
  },
  {
    year: "2021",
    title: "Emerging Developer of the Year",
    organization: "Property Awards Asia",
    icon: Award,
    desc: "Celebrated for rapid growth and commitment to quality in the luxury real estate segment.",
    image: "/award4.jpg"
  }
];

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
        <div className="absolute inset-0 bg-primary/72" />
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
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              Our commitment to excellence has been consistently recognized by industry leaders and esteemed organizations across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 bg-[#F5F3EE]">
        <div className="container mx-auto max-w-5xl">
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-secondary/30 md:-translate-x-1/2" />

            <div className="space-y-14">
              {awards.map((award, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={fadeInUp}
                    className={`relative flex flex-col md:flex-row gap-8 items-center ${isLeft ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 w-5 h-5 rounded-full bg-secondary border-4 border-[#F5F3EE] md:-translate-x-1/2 z-10 shadow-md" />

                    <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div
                        className="bg-white rounded-3xl overflow-hidden border border-secondary/20 shadow-[0_10px_30px_rgba(0,0,0,0.10)] hover:shadow-[0_16px_40px_rgba(201,166,70,0.22)] hover:border-secondary/50 hover:-translate-y-1 transition-all duration-400 relative group"
                        style={{ borderRadius: 24 }}
                      >
                        {/* Card image — full cover */}
                        <div className="relative h-72 overflow-hidden">
                          <img
                            src={award.image}
                            alt={award.title}
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                          {/* Year + icon overlay */}
                          <div className={`absolute bottom-4 px-5 flex items-center gap-2 ${isLeft ? 'left-0' : 'right-0'}`}>
                            <span className="text-3xl font-serif font-bold text-white/80 drop-shadow">{award.year}</span>
                            <award.icon className="w-7 h-7 text-secondary drop-shadow-lg" />
                          </div>
                        </div>

                        {/* Card content */}
                        <div className={`p-7 ${isLeft ? 'text-left' : 'text-right'}`}>
                          <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-2 leading-snug">{award.title}</h3>
                          <p className="text-sm font-semibold tracking-wider text-secondary uppercase mb-3">{award.organization}</p>
                          <p className="text-muted-foreground leading-relaxed text-sm">{award.desc}</p>
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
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
