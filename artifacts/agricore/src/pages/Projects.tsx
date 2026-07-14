import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight, Building2 } from "lucide-react";
import { Link } from "wouter";

const allProjects = [
  {
    id: 1,
    title: "Green Valley Residences",
    category: "Residential",
    status: "Running",
    location: "Madhya Pradesh",
    desc: "Premium gated community with luxury villas and modern amenities.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80"
  },
  {
    id: 2,
    title: "National Highway Bridge",
    category: "Infrastructure",
    status: "Completed",
    location: "Madhya Pradesh",
    desc: "A major 340-metre highway bridge spanning across a national river corridor.",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80"
  },
  {
    id: 3,
    title: "Agricore Township Phase 1",
    category: "Residential",
    status: "Upcoming",
    location: "Madhya Pradesh",
    desc: "An integrated residential township planned with schools, parks, and utilities.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80"
  },
  {
    id: 4,
    title: "Aura Luxury Towers",
    category: "Residential",
    status: "Completed",
    location: "Indore, MP",
    desc: "High-rise luxury residential towers with world-class amenities and views.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
  },
  {
    id: 5,
    title: "Riverfront Commercial Park",
    category: "Commercial",
    status: "Running",
    location: "Bhopal, MP",
    desc: "A premium commercial park with offices, retail spaces, and green zones.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
  },
  {
    id: 6,
    title: "Agricore Financial Hub",
    category: "Commercial",
    status: "Upcoming",
    location: "Madhya Pradesh",
    desc: "A cutting-edge financial district hub catering to corporate and banking sectors.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
  },
  {
    id: 7,
    title: "State Highway Extension SH-47",
    category: "Infrastructure",
    status: "Running",
    location: "MP – Chhattisgarh Border",
    desc: "State highway extension project spanning 85 km with bridges and culverts.",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80"
  },
  {
    id: 8,
    title: "Greenfield Industrial Zone",
    category: "Commercial",
    status: "Completed",
    location: "Pithampur, MP",
    desc: "Industrial plot development with road network and utilities for manufacturers.",
    image: "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=1200&q=80"
  },
  {
    id: 9,
    title: "Narmada Valley Farmhouses",
    category: "Residential",
    status: "Upcoming",
    location: "Narmada Valley, MP",
    desc: "Scenic farmhouse plots along the Narmada river with eco-friendly development.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80"
  }
];

const tabs = ["All", "Running", "Completed", "Upcoming"];

const statusColors: Record<string, string> = {
  Running: "bg-primary text-white",
  Completed: "bg-primary text-white",
  Upcoming: "bg-secondary text-white"
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All"
    ? allProjects
    : allProjects.filter(p => p.status === activeTab);

  return (
    <div className="w-full pt-20 bg-background min-h-screen">

      {/* Hero */}
      <section className="relative py-24 px-4 bg-[#eef3f9] overflow-hidden">
        <div className="container mx-auto text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Portfolio</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6">Our Projects</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A showcase of our commitment to excellence across residential, commercial, and infrastructure developments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-10 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "8", label: "States Covered" },
              { value: "10,000+", label: "Happy Clients" },
              { value: "15+", label: "Years of Expertise" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl md:text-4xl font-serif font-bold text-secondary">{stat.value}</p>
                <p className="text-white/80 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                data-testid={`filter-${tab.toLowerCase()}`}
                className={`px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                  activeTab === tab
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-white text-foreground border-border hover:border-primary/50 hover:bg-[#eef3f9]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-white rounded-xl overflow-hidden shadow-md border border-border/40 cursor-pointer hover:shadow-2xl transition-shadow duration-300"
                  data-testid={`project-card-${project.id}`}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    {/* Status badge */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm ${statusColors[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center z-10">
                      <span className="text-secondary text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                      <h3 className="text-xl font-serif font-bold text-white mb-3">{project.title}</h3>
                      <p className="text-white/80 text-sm mb-4 leading-relaxed">{project.desc}</p>
                      <div className="flex items-center text-white/70 gap-2 mb-5">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{project.location}</span>
                      </div>
                      <Link href="/contact">
                        <span className="inline-flex items-center text-xs font-bold text-white uppercase tracking-wider border border-white/50 px-4 py-2 rounded-sm hover:bg-white hover:text-primary transition-colors">
                          Enquire <ArrowRight className="ml-2 w-3 h-3" />
                        </span>
                      </Link>
                    </div>
                  </div>
                  {/* Info below image (always visible) */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-secondary uppercase tracking-widest">{project.category}</span>
                    </div>
                    <h3 className="text-base font-serif font-bold text-primary mb-2 line-clamp-1">{project.title}</h3>
                    <p className="text-muted-foreground text-xs mb-3 line-clamp-2">{project.desc}</p>
                    <div className="flex items-center text-muted-foreground gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-xs">{project.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <Building2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#eef3f9] text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-serif font-bold text-primary mb-4">Have a Project in Mind?</h2>
          <p className="text-muted-foreground mb-8">Let's discuss how AGRICORE can bring your real estate or infrastructure vision to life.</p>
          <Link href="/contact">
            <button className="h-14 px-10 text-base bg-primary hover:bg-[#264d7a] text-white font-semibold transition-all duration-300 ease-out inline-flex items-center gap-2" data-testid="cta-contact">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
