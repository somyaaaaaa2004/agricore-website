import { motion } from "framer-motion";
import { Building2, Map, Users, Target, Award, Phone, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

// team-composite.png is a 4-wide strip: left→right in file ≈ Savita (5%), Kasav (35%), Yash (65%), Gagan (95%).
// Card order is Gagan → Savita → Yash → Kasav, so each name maps to its slice in the sprite.
const leaders = [
  {
    name: "Mr. Gagan Kumar Patidar",
    role: "Founder & CEO",
    phone: "+91 9826087491",
    bgPos: "95% 25%",
    desc: "A visionary entrepreneur with over 15 years of experience in real estate development, civil engineering, and government infrastructure projects. Mr. Patidar founded AGRICORE with the mission of cultivating wealth through integrity, excellence, and innovation."
  },
  {
    name: "Mrs. Savita Patidar",
    role: "Co-Founder & Director",
    phone: "+91 8827784598",
    bgPos: "2% 25%",
    desc: "A passionate and astute leader who plays a pivotal role in shaping AGRICORE's corporate culture, stakeholder relations, and strategic growth. Mrs. Savita Patidar brings grace, diligence, and sharp business acumen to every endeavour."
  },
  {
    name: "Mr. Yash Patidar",
    role: "Managing Director",
    phone: "+91 8815151818",
    bgPos: "65% 18%",
    desc: "A dynamic leader specializing in investment consulting, property management, and turnkey project execution. Mr. Yash Patidar drives AGRICORE's growth strategy and ensures every project is delivered with precision and client satisfaction at its core."
  },
  {
    name: "Mr. Kasav Patidar",
    role: "Director — Business Development",
    phone: "+91 6262156464",
    bgPos: "35% 20%",
    desc: "An energetic and forward-thinking professional responsible for expanding AGRICORE's project portfolio and client relationships. Mr. Kasav Patidar leads new venture development with a sharp focus on market opportunities and sustainable growth."
  }
];

export default function About() {
  return (
    <div className="w-full pt-20">
      {/* Page Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85"
          alt="Modern Architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(rgba(33, 32, 32, 0.58), rgba(26,61,102,0.58))",
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Our Story</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-white">About AGRICORE</h1>
            <p className="text-lg md:text-xl text-[#E2E8F0] max-w-2xl mx-auto font-light">
              Cultivating wealth and building legacy since our inception.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About — Image + Text */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
                  alt="Infrastructure and Real Estate"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary text-white px-8 py-5 rounded-xl shadow-xl">
                <p className="text-3xl font-serif font-bold">15+</p>
                <p className="text-sm font-medium opacity-90">Years of Excellence</p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-secondary" />
                <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Who We Are</span>
              </div>
              <h2 className="text-4xl font-serif font-bold text-primary mb-6 leading-tight">
                Building India's Future, One Project at a Time
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
                <p>
                  At <strong className="text-foreground">AGRICORE REAL ESTATES PVT. LTD.</strong>, we deliver end-to-end property solutions backed by expertise, trust, and performance. From premium residential developments to vital national infrastructure, we are the partner that brings your vision to life.
                </p>
                <p>
                  Founded on the principle of cultivating wealth through integrity, we have grown into a multi-disciplinary powerhouse operating across real estate development, infrastructure construction, investment consulting, and property management.
                </p>
                <p>
                  With a presence across 8 states and 50+ successfully delivered projects, our track record speaks for itself. Every project carries the AGRICORE promise: quality materials, transparent dealings, and on-time delivery.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {["50+ Projects Delivered", "10,000+ Happy Families", "8 States Coverage", "Government Certified"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span className="text-sm font-medium text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-[#eef3f9]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-primary">Our Purpose</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-white p-12 border-l-4 border-primary rounded-r-2xl shadow-sm"
            >
              <Target className="w-10 h-10 text-primary mb-6" />
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                To be India's most trusted and innovative real estate and infrastructure development brand, setting global standards in quality, sustainability, and customer wealth cultivation. We envision an India where world-class infrastructure and premium living spaces are seamlessly integrated.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-white p-12 border-l-4 border-secondary rounded-r-2xl shadow-md"
            >
              <Map className="w-10 h-10 text-secondary mb-6" />
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                To deliver uncompromising quality in every project — whether it's a luxury high-rise or a vital national highway bridge. We strive to create sustainable value for our stakeholders, enrich communities, and construct spaces that stand as testaments to architectural excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Our Leaders</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h2 className="text-4xl font-serif font-bold text-primary">Leadership Team</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Guided by experience, driven by vision — meet the people behind AGRICORE's success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch">
            {leaders.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-2xl shadow-xl border border-secondary/30 overflow-hidden group hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full"
                data-testid={`leader-card-${i}`}
              >
                {/* Portrait — equal height/width slots, rounded top only (reference layout) */}
                <div className="relative w-full h-[300px] shrink-0 overflow-hidden rounded-t-2xl bg-muted/30">
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{
                      backgroundImage: "url('/team-composite.png')",
                      backgroundSize: "500% auto",
                      backgroundPosition: leader.bgPos,
                      backgroundRepeat: "no-repeat",
                    }}
                  />
                </div>

                <div className="px-5 pt-5 pb-5 flex flex-col flex-1 border-t border-secondary/15">
                  <p className="font-serif font-bold text-primary text-lg leading-snug">{leader.name}</p>
                  <p className="text-secondary text-xs font-bold tracking-widest uppercase mt-1.5">{leader.role}</p>
                  <div className="h-px w-8 bg-secondary/40 my-3" />
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 text-left">{leader.desc}</p>
                  {leader.phone && (
                    <a
                      href={`tel:${leader.phone.replace(/\s/g, "")}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-secondary transition-colors mt-4"
                      data-testid={`leader-phone-${i}`}
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      {leader.phone}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-[#355478] text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-serif font-bold text-white mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Integrity", desc: "Unwavering honesty and transparency in all our dealings." },
              { title: "Excellence", desc: "Setting the highest standards in design and execution." },
              { title: "Innovation", desc: "Embracing new technologies for better, smarter builds." },
              { title: "Sustainability", desc: "Building responsibly for future generations." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-border bg-white hover:shadow-lg transition-all rounded-xl"
              >
                <h3 className="text-xl font-serif font-bold text-primary mb-4">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* CTA */}
{/* CTA */}
<section className="py-10 bg-white mb-5">
  <div className="container mx-auto px-4 text-center">

    <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#355478] mb-6 leading-tight">
      Ready to Partner With Us?
    </h2>

    <p className="text-[#355478] mb-8 max-w-3xl mx-auto font-sans md:text-lg leading-relaxed">
      Discover how AGRICORE can help cultivate your wealth through our premium
      real estate and infrastructure projects.
    </p>

    <div className="flex justify-center">
      <Link href="/services">
        <Button
          className="bg-white text-[#355478] border border-[#355478] hover:bg-[#355478] hover:text-white h-12 px-8 font-semibold rounded-none"
          data-testid="explore-services-btn"
        >
          Explore Our Services
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </Link>
    </div>

  </div>
</section>

    </div>
  );
}