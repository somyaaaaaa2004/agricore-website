import { motion } from "framer-motion";
import { ArrowRight, Building2, Map, TrendingUp, Trophy, Users, ChevronDown, CheckCircle2, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="w-full flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <motion.img
            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=85&fit=crop&crop=center"
            alt="City Infrastructure"
            className="absolute w-full h-full object-cover"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "easeOut" }}
          />
          <div
            className="absolute inset-0 z-10"
            style={{
              background: "linear-gradient(rgba(26,61,102,0.48), rgba(26,61,102,0.58))",
            }}
          />
        </div>

        <div className="relative z-20 container mx-auto px-4 md:px-6 text-center text-white mt-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-medium tracking-wider mb-6 uppercase"
            >
              Agricore Real Estates
            </motion.span>
            
            <motion.h1 
              variants={fadeInUp}
              className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 drop-shadow-lg"
            >
              <span className="bg-gradient-to-r from-secondary to-[#e2c25a] bg-clip-text text-transparent drop-shadow-none [text-shadow:none]">Cultivating Wealth</span> <br />
              <span className="bg-gradient-to-r from-secondary to-[#e2c25a] bg-clip-text text-transparent font-medium italic text-4xl md:text-6xl lg:text-7xl mt-2 block drop-shadow-none [text-shadow:none]">Through Visionary Spaces</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-[#E2E8F0] max-w-2xl mb-10 leading-relaxed font-light drop-shadow-md"
            >
              Where Nature Meets Infrastructure Excellence. We build premium residential, commercial, and vital infrastructure that shapes tomorrow's India.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
              <Link href="/projects">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-primary hover:bg-[#264d7a] text-white rounded-none transition-all duration-300 ease-out">
                  Explore Projects
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base border-secondary text-secondary hover:bg-secondary hover:text-primary rounded-none bg-transparent transition-all duration-300 ease-out">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-widest mb-2 opacity-70">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 opacity-70" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-[#eef3f9]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="relative"
            >
              <div className="aspect-[4/5] relative w-full max-w-md mx-auto overflow-hidden rounded-t-full shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80" 
                  alt="Luxury Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-64 bg-white p-6 shadow-xl hidden md:flex flex-col justify-center border-l-4 border-secondary">
                <span className="text-5xl font-serif text-primary font-bold mb-2">15+</span>
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider leading-tight">Years of<br />Excellence</span>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-secondary" />
                <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Who We Are</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
                Building Legacy Through <span className="text-secondary italic font-medium">Uncompromising Quality</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                AGRICORE is a premium Indian real estate and infrastructure company specializing in real estate development, bridge construction, land development, and unparalleled investment opportunities.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We don't just build structures; we cultivate wealth. From literal infrastructure connecting cities to smart urban developments elevating lifestyles, our vision is to shape India's skyline with trust, innovation, and supreme luxury.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-5 h-5" />
                  <span className="font-medium text-foreground">Premium Residential</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-5 h-5" />
                  <span className="font-medium text-foreground">Bridge Construction</span>
                </div>
              </div>
              <Link href="/about">
                <Button variant="link" className="mt-8 p-0 h-auto text-primary hover:text-secondary text-base font-semibold group flex items-center gap-2">
                  Read Our Story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Our Expertise</span>
              <div className="h-px w-12 bg-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">
              Comprehensive Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Real Estate", icon: Building2, desc: "Premium residential and commercial properties designed for modern luxury." },
              { title: "Infrastructure", icon: Map, desc: "Building bridges and vital infrastructure connecting tomorrow's India." },
              { title: "Investments", icon: TrendingUp, desc: "Strategic wealth cultivation through high-yield property investments." },
              { title: "Urban Planning", icon: Leaf, desc: "Sustainable, smart city developments balancing nature and innovation." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border/50"
              >
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision — full-width cinematic hero (background-image cover) */}
      <section
        className="relative left-1/2 flex h-[85vh] min-h-[85vh] w-screen max-w-none -translate-x-1/2 items-center justify-center overflow-hidden p-0 m-0 border-0"
        style={{
          width: "100vw",
          backgroundImage: "url('/home-vision-bg.png?v=2')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
        aria-label="Building Tomorrow's India Today"
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(rgba(26,61,102,0.42), rgba(26,61,102,0.55))",
          }}
          aria-hidden
        />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-5xl px-6 text-center"
        >
          <h2
            className="font-serif text-4xl font-bold leading-[1.15] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ color: "#d4af37" }}
          >
            Building Tomorrow&apos;s
            <br />
            <span className="font-medium italic">India Today</span>
          </h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-6 h-1 w-24"
            style={{ backgroundColor: "#d4af37" }}
            aria-hidden
          />
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-[#eef3f9]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-secondary" />
                <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Portfolio</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">
                Featured Projects
              </h2>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-none">
                View All Projects
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Green Valley Residences", tag: "Running", img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80", type: "Premium Residential" },
              { title: "National Highway Bridge NH-48", tag: "Completed", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80", type: "Infrastructure" },
              { title: "Smart City Phase 2", tag: "Upcoming", img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80", type: "Urban Development" }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group bg-white rounded-xl overflow-hidden shadow-lg border border-border/50 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary rounded-sm">
                    {project.tag}
                  </div>
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d66]/65 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-semibold text-secondary uppercase tracking-widest mb-2">{project.type}</span>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4 line-clamp-2">{project.title}</h3>
                  <Link href={`/projects`} className="mt-auto inline-flex items-center text-sm font-bold text-primary hover:text-secondary transition-colors uppercase tracking-wider">
                    Explore Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { num: "15+", label: "Years Experience" },
              { num: "50+", label: "Projects Delivered" },
              { num: "10k+", label: "Happy Families" },
              { num: "8", label: "States Coverage" }
            ].map((stat, i) => (
              <div key={i} className="text-center flex flex-col items-center">
                <span className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-secondary mb-2">{stat.num}</span>
                <span className="text-sm md:text-base font-medium uppercase tracking-widest text-white/80">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <Trophy className="w-12 h-12 text-secondary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Let's Build Your Future Together
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Whether you're looking for a premium residence, a lucrative investment, or an infrastructure partner, Agricore delivers excellence.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-14 px-10 text-lg bg-primary hover:bg-[#264d7a] text-white rounded-none transition-all duration-300 ease-out">
              Start a Conversation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
