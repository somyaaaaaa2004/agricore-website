import { motion } from "framer-motion";
import { Building2, Map, TrendingUp, Leaf, ArrowRight, CheckCircle2, HardHat, Truck, FileText, Home, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const services = [
  {
    id: "property",
    title: "All Types of Property Services",
    icon: Home,
    cta: "Buy | Sell | Invest | Develop — Everything Under One Roof",
    desc: "Comprehensive property solutions covering every segment of real estate across urban and rural India. From a residential plot to a commercial showroom, we handle it all.",
    features: [
      "Residential Plots, Flats & Luxury Villas",
      "Independent Houses & Duplexes",
      "Agricultural Land & Farmhouses",
      "Commercial Properties: Shops, Offices, Showrooms",
      "Industrial Land, Warehouses & Factory Spaces"
    ],
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80"
  },
  {
    id: "consulting",
    title: "Real Estate Consulting & Investment Advisory",
    icon: TrendingUp,
    cta: "We turn opportunities into profitable investments.",
    desc: "Strategic advisory backed by deep market intelligence and legal expertise. We help investors maximize ROI and navigate complex real estate markets with confidence.",
    features: [
      "Property Investment Planning",
      "Market Insights & Growth Analysis",
      "Legal & Documentation Support",
      "Property Valuation & Deal Structuring"
    ],
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80"
  },
  {
    id: "infrastructure",
    title: "Government & Infrastructure Projects",
    icon: Map,
    cta: "Reliable execution with full compliance and professionalism.",
    desc: "Trusted partner for large-scale government and public infrastructure mandates. Our team has extensive experience in road, highway, and government land development projects.",
    features: [
      "Road Construction & Highway Projects",
      "Government Land Development",
      "Infrastructure Planning & Execution",
      "Tender-Based Project Support",
      "Liaisoning with Government Authorities"
    ],
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80"
  },
  {
    id: "construction",
    title: "Construction & Turnkey Development",
    icon: HardHat,
    cta: "From idea to reality — we build with precision.",
    desc: "End-to-end construction services from foundation to finishing. We manage every phase of the build cycle so clients experience zero hassle and maximum quality.",
    features: [
      "Residential & Commercial Construction",
      "Turnkey Project Execution",
      "Layout Planning & Site Development",
      "Renovation & Redevelopment Projects"
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
  },
  {
    id: "equipment",
    title: "Construction Equipment & Material Supply",
    icon: Truck,
    cta: "Quality materials + reliable supply chain = strong foundation.",
    desc: "We supply high-grade construction materials and rent heavy machinery to support projects of all scales — ensuring your build never stalls due to supply issues.",
    features: [
      "Supply of Cement, Steel, Sand & Building Materials",
      "Rental of Construction Equipment & Machinery",
      "Support for Small to Large-Scale Projects"
    ],
    image: "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=1200&q=80"
  },
  {
    id: "legal",
    title: "Legal, Loan & Documentation Assistance",
    icon: FileText,
    cta: "100% transparency and peace of mind.",
    desc: "Navigate complex property legalities with our expert team. From title verification to home loan assistance, we ensure every transaction is clean, compliant, and protected.",
    features: [
      "Title Verification & Legal Checks",
      "Registry & Agreement Support",
      "Home Loan & Financial Assistance",
      "Government Approvals & Compliance"
    ],
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80"
  },
  {
    id: "management",
    title: "Property Management Services",
    icon: Wrench,
    cta: "Your property, professionally managed.",
    desc: "Protect and grow the value of your assets with our professional property management services. We handle tenants, maintenance, and reporting so you don't have to.",
    features: [
      "Rental & Tenant Management",
      "Property Maintenance & Upkeep",
      "Regular Monitoring & Reporting"
    ],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
  }
];

export default function Services() {
  return (
    <div className="w-full pt-20 bg-background">
      {/* Page Hero */}
      <section className="relative py-24 px-4 overflow-hidden bg-[#eef3f9]">
        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Our Expertise</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6">Comprehensive Capabilities</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              From crafting luxury residences to constructing vital national infrastructure, AGRICORE's multi-disciplinary expertise drives India's growth story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Cards */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-border/40 flex flex-col transition-all duration-300 hover:-translate-y-1"
                data-testid={`service-card-${service.id}`}
              >
                {/* Card Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d66]/55 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-md">
                    <service.icon className="w-5 h-5 text-secondary" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-7 flex flex-col flex-grow">
                  <h3 className="text-xl font-serif font-bold text-primary mb-3 leading-tight">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{service.desc}</p>

                  <ul className="space-y-2 mb-6 flex-grow">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-5 border-t border-border/50">
                    <p className="text-xs font-semibold text-secondary italic mb-4">"{service.cta}"</p>
                    <Link href="/contact">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-primary text-primary hover:bg-primary hover:text-white rounded-none w-full group/btn"
                        data-testid={`cta-${service.id}`}
                      >
                        Enquire Now <ArrowRight className="ml-2 w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Agricore — Full Width BG */}
      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=80"
          alt="City skyline"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(rgba(26,61,102,0.52), rgba(26,61,102,0.62))",
          }}
        />
        <div className="relative z-10 container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Our Advantage</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Why Choose AGRICORE?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { point: "Complete Real Estate & Infrastructure Solutions under one roof" },
              { point: "Deep expertise in Government & Road Construction Projects" },
              { point: "Strong market knowledge with a professional, dedicated team" },
              { point: "Transparent deals with full legal security and documentation" },
              { point: "Commitment to quality materials and timely project delivery" },
              { point: "Trusted by 10,000+ families across 8 states of India" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6"
              >
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <p className="text-white/90 text-sm font-medium leading-relaxed">{item.point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-[#eef3f9]">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">Need a Custom Solution?</h2>
          <p className="text-lg text-muted-foreground mb-10">
            Our team of experts is ready to discuss your specific real estate or infrastructure requirements. Let's build something extraordinary together.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-14 px-10 text-lg bg-primary hover:bg-[#264d7a] text-white rounded-none shadow-lg transition-all duration-300 ease-out" data-testid="cta-contact">
              Contact Our Experts
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
