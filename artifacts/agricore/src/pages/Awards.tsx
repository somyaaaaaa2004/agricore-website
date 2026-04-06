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
    desc: "Awarded for outstanding architectural design and sustainable execution at Green Valley Residences."
  },
  {
    year: "2023",
    title: "Infrastructure Development Firm of the Year",
    organization: "Construction Week India",
    icon: Star,
    desc: "Recognized for timely completion of complex highway and bridge projects across multiple states."
  },
  {
    year: "2022",
    title: "Excellence in Safety Standards",
    organization: "Safety Council of India",
    icon: ShieldCheck,
    desc: "Honored for maintaining zero-incident records across all major construction sites."
  },
  {
    year: "2021",
    title: "Emerging Developer of the Year",
    organization: "Property Awards Asia",
    icon: Award,
    desc: "Celebrated for rapid growth and commitment to quality in the luxury real estate segment."
  }
];

export default function Awards() {
  return (
    <div className="w-full pt-20 bg-[#F5F3EE] min-h-screen">
      <section className="py-24 px-4">
        <div className="container mx-auto text-center max-w-3xl mb-20">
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
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6">Awards & Accolades</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Our commitment to excellence has been consistently recognized by industry leaders and esteemed organizations across India.
            </p>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl">
          <div className="relative">
            {/* Center line for timeline */}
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
                    <div className="bg-white p-8 rounded-xl shadow-md border border-border hover:shadow-xl hover:border-secondary/50 transition-all duration-300 relative group overflow-hidden">
                      {/* Decorative accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-secondary/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />
                      
                      <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                        <span className="text-4xl font-serif font-bold text-primary/20">{award.year}</span>
                        <award.icon className="w-8 h-8 text-secondary" />
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-2">{award.title}</h3>
                      <p className="text-sm font-semibold tracking-wider text-secondary uppercase mb-4">{award.organization}</p>
                      <p className="text-muted-foreground leading-relaxed">{award.desc}</p>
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
            {/* Placeholder logos since we can't use external images reliably here, just text */}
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
