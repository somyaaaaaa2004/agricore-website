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
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80"
  },
  {
    year: "2023",
    title: "Infrastructure Development Firm of the Year",
    organization: "Construction Week India",
    icon: Star,
    desc: "Recognized for timely completion of complex highway and bridge projects across multiple states.",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80"
  },
  {
    year: "2022",
    title: "Excellence in Safety Standards",
    organization: "Safety Council of India",
    icon: ShieldCheck,
    desc: "Honored for maintaining zero-incident records across all major construction sites.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
  },
  {
    year: "2021",
    title: "Emerging Developer of the Year",
    organization: "Property Awards Asia",
    icon: Award,
    desc: "Celebrated for rapid growth and commitment to quality in the luxury real estate segment.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
  }
];

export default function Awards() {
  return (
    <div className="w-full pt-20 min-h-screen">

      {/* Hero with uploaded background image */}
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
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            <div className="space-y-12">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={fadeInUp}
                  className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-[#F5F3EE] md:-translate-x-1/2 z-10" />

                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:text-left md:pr-12' : 'md:text-right md:pl-12'}`}>
                    <div className="bg-white rounded-xl shadow-md border border-border hover:shadow-xl hover:border-secondary/50 transition-all duration-300 relative group overflow-hidden">

                      {/* Card image */}
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={award.image}
                          alt={award.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-3 left-4 flex items-center gap-2">
                          <span className="text-3xl font-serif font-bold text-white/60">{award.year}</span>
                          <award.icon className="w-7 h-7 text-secondary drop-shadow-md" />
                        </div>
                      </div>

                      {/* Card content */}
                      <div className="p-7">
                        {/* Decorative accent */}
                        <div className="absolute top-0 right-0 w-16 h-16 bg-secondary/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />

                        <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-2">{award.title}</h3>
                        <p className="text-sm font-semibold tracking-wider text-secondary uppercase mb-3">{award.organization}</p>
                        <p className="text-muted-foreground leading-relaxed text-sm">{award.desc}</p>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:block w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured in section */}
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
