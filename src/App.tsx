/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Film, 
  Video, 
  Mic2, 
  Mail, 
  Download, 
  ArrowRight, 
  ChevronDown, 
  Instagram, 
  Linkedin, 
  ExternalLink,
  Menu,
  X,
  ArrowLeft,
  ArrowRight as ArrowRightIcon,
  Construction,
  Home,
  User,
  MessageSquare
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "The Midnight Reel",
    year: "2023",
    role: "Feature Film",
    description: "Lead Cinematographer for this noir-inspired thriller set in downtown LA.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMZlyWaPJTJGvbZls3YrtnZpTlr_5-kqJQ9_DmjxDu4N6CsLnsOjPgEWWHW-o9fweLfs39DHGpwkFOrPqBODWA-3zBEZUyG9H5iCht2SVLQM3rtaHy6sJ18Dro-yQTPjMk2sX9YTQImdb_aiP7bbfW3nxRA17VdUSJLwnSIWaYrev9vOQyro9puNWS7z3G5AroaaGajQ9ZAe8sCcRekePNBmr-JUbs5mtI4GHQllSgUHfQNGjO167uSnvihdC3BSBWIqq9waL1mucN"
  },
  {
    id: 2,
    title: "Dust & Echoes",
    year: "2022",
    role: "Short Film",
    description: "1st Assistant Director managing production in extreme desert conditions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1w3cdWDmiEuc2LmN56IyzIe04RmqGl-NP_FV96VEOTBOGn1UW31vefWlOwFqkHGLpESp4QDh-rTyMK6rpaYcs_FAh4pW8GEAZbMgzKY8yqJOCbQbG_RT60Y6A5AFxbl5m6ULCCUGW30pWc920e-HvxY8ynG7dXwQ42d3HvTwUg_Ycfe2M7dpcyxHlbTwrZ1ATPB6WgP5SOjoUNYF3ls9IaN7PzvD8MFOQcK3FUFInMrR_kA2GtxX3ysf8EURNhI2uZt1XIHoyrm-D"
  },
  {
    id: 3,
    title: "Neon Pulse",
    year: "2021",
    role: "Feature Film",
    description: "Audio Department Lead / Boom Operator for a fast-paced action series.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqEOOiLH1-c59nB2VugLItvhFqXqeFQhud6B0MGPgWEvaJ6ugTmXpnEP-oaIuCDgQ5vXkWZBeKN9EB8GAQUUratSBJ1gwFzD3x3SMDMdOou1i3CplLVrve4_QXRqYh8L7kfGVx6vCJQBs2jnOOP30p-cdjqbul605PfTXygy0Ba5GfnwoEpzm04j_4eiO1fGPBGntxwNJneDhTruIuDaMVMcR-iAo9XLf0hLWDHhYPDHGuazXSxAsoqCStUfkRh_HTNHzeQiLZG4Bk"
  }
];

const SKILLS = [
  { name: "1st AD", icon: <Film className="w-4 h-4" /> },
  { name: "Cinematography", icon: <Video className="w-4 h-4" /> },
  { name: "Sound Mixing", icon: <Mic2 className="w-4 h-4" /> },
  { name: "Color Grading", icon: <Construction className="w-4 h-4" /> },
  { name: "Script Supervision", icon: <Film className="w-4 h-4" /> },
  { name: "Movie Magic Scheduling", icon: <Film className="w-4 h-4" /> },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-background-dark overflow-x-hidden">
      {/* Grain effect */}
      <div className="fixed inset-0 grain-overlay z-50 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 z-40 w-full border-b border-primary/10 bg-background-dark/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Film className="text-primary w-8 h-8" />
            <span className="text-xl font-black tracking-tighter uppercase text-slate-100">Giovanni</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-slate-400">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <button className="rounded-lg bg-primary px-5 py-2 text-sm font-bold text-background-dark hover:bg-primary/90 transition-all active:scale-95">
            HIRE ME
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-background-dark/40 via-background-dark/60 to-background-dark z-10" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN-zMTw-HLZ46rk5JP0TDXRnQXPN4-hERJlV5_xzx2ZG8mceCW4CDAw-VOcIZCTe2WDIEGQ4R5zulMdt06_E0z0mDm8cvo0H9mDNSTS66ODfvHtj03JNfMNV6v1WDYxcCUvVWSwO4WUK7RmJf9IhobkPXIxJV6P5QRUISCHbdjGa8Tv8j0R3Ck04HLvoe6YBx2vLxP8lpii9Dz0MzMFqoOsbE-GoObLcvecvsoZ8erC7U1Etgpocr2QclR2QzZlTjbD-g_NpV9rN6e" 
              alt="LA Skyline" 
              className="h-full w-full object-cover grayscale-[30%]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-20 text-center px-6 max-w-4xl mx-auto"
          >
            <h1 className="mb-4 text-7xl font-black tracking-tighter text-slate-100 md:text-9xl uppercase italic">
              Giovanni
            </h1>
            <p className="mb-8 text-lg font-light tracking-[0.2em] text-primary uppercase md:text-xl">
              20 Years of Cinematic Excellence in Los Angeles
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["1st Assistant Director", "Cinematographer", "Boom Operator"].map((role) => (
                <span key={role} className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                  {role}
                </span>
              ))}
            </div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-16"
            >
              <ChevronDown className="text-primary/50 w-10 h-10 mx-auto" />
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 bg-background-dark relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-primary/20 rounded-xl blur-2xl group-hover:bg-primary/30 transition-all" />
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] border border-primary/20">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6Yopali8e0ZpDP7SUFgvLnc1b9k0Roq1latBCDEEs9PUadI7Yi3JntOfdk7yNKkpRvHPSv-uWbnxOpXpYLQemBTk35Ij9lsr0PcO-svH9s4ltls-BQaPa8qfTMHE0P1d4zQ1Kx_hgC2TFP1mfQMPFLJlxu9pdD5UioXggAkxe0k_Pp8IN0HTxI26S4f5bY2fN67BoZ9hjyVBjHUC1JgB4OWd7-Ep1w_GqWQFd0ntVlfCY2Ltq3aXaokHjrMe1sgUpqiPZoTY4BFmB" 
                  alt="Giovanni Profile" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-4">
                <span className="h-px w-12 bg-primary" /> The Craft
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-100 mb-8 leading-tight">
                Versatility forged in the heart of Hollywood.
              </h3>
              <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
                <p>
                  With two decades of experience navigating the high-stakes environments of Los Angeles film sets, Giovanni has mastered the delicate balance between technical precision and creative vision.
                </p>
                <p>
                  From orchestrating complex logistics as a 1st Assistant Director to capturing the perfect light as a Cinematographer, his multifaceted background ensures every frame serves the story.
                </p>
                <p>
                  Whether it's a multi-million dollar feature or an intimate independent short, Giovanni brings a "set-first" mentality that prioritizes excellence, efficiency, and artistic integrity.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-primary/10 pt-10">
                <div>
                  <p className="text-3xl font-black text-primary">20+</p>
                  <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-primary">150+</p>
                  <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">Projects Completed</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 bg-surface-dark">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-4">Portfolio</h2>
                <h3 className="text-4xl font-bold text-slate-100">Featured Projects</h3>
              </div>
              <div className="flex gap-4">
                <button className="p-2 border border-slate-700 rounded-full hover:border-primary text-slate-400 hover:text-primary transition-all">
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <button className="p-2 border border-slate-700 rounded-full hover:border-primary text-slate-400 hover:text-primary transition-all">
                  <ArrowRightIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative overflow-hidden rounded-xl bg-background-dark border border-slate-800 hover:border-primary/50 transition-all"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase border border-primary/30 px-2 py-0.5 rounded">
                        {project.role}
                      </span>
                      <span className="text-slate-500 text-sm italic font-light">{project.year}</span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-100 mb-2">{project.title}</h4>
                    <p className="text-slate-400 text-sm font-light mb-6">{project.description}</p>
                    <a href="#" className="flex items-center gap-2 text-primary text-xs font-bold tracking-widest uppercase hover:underline">
                      View Details <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-24">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3 text-slate-100">
                <Construction className="text-primary w-6 h-6" /> Technical Expertise
              </h3>
              <div className="flex flex-wrap gap-4">
                {SKILLS.map((skill) => (
                  <div key={skill.name} className="px-5 py-3 rounded-full border border-primary/20 bg-primary/5 flex items-center gap-3 hover:bg-primary/10 transition-colors cursor-default">
                    <span className="text-primary">{skill.icon}</span>
                    <span className="text-sm font-medium text-slate-300">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 text-center">
              <button className="inline-flex items-center gap-3 border border-primary text-primary px-8 py-3 rounded-lg font-bold tracking-widest uppercase text-sm hover:bg-primary hover:text-background-dark transition-all">
                Explore Full Filmography
              </button>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 relative min-h-[60vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhdgCsNuTqPZvy_UeweFThPiLrR8YGWPVWQHifRWLwbldVg01z_V3jkzp9K0OnUTJvLg49N-hEISFt1guVO-xMw3-hMx6l6HowTTE3UZWxZYtSFQ2lSxvKQ9Qe6Kmu98wT2IJXafGaCixdM2_8g5BpHxUA6X1eC_KFLqd8eXND_ANzJOfPjORv75-WXiXmgi_G8eCWuOOKoWsfoBYxGHLt9srqFQEJ5QCppM7eI0iCUNhY4He_cJvhs6RBnymJ1q1QNTZz5Iozjdaf" 
              alt="Background Contact" 
              className="h-full w-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-background-dark" />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-6xl font-black text-slate-100 mb-6 uppercase tracking-tight">Ready for your next production?</h2>
            <p className="text-slate-400 text-lg md:text-xl font-light mb-12">Currently taking bookings for Q3 and Q4 2024. Let's create something timeless.</p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <a href="mailto:hello@giovanni.film" className="flex items-center justify-center gap-3 bg-primary text-background-dark px-10 py-4 rounded-lg font-black tracking-widest uppercase hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" /> Email Giovanni
              </a>
              <a href="#" className="flex items-center justify-center gap-3 border border-slate-700 bg-slate-900/50 text-slate-100 px-10 py-4 rounded-lg font-black tracking-widest uppercase hover:bg-slate-800 transition-all">
                <Download className="w-5 h-5" /> Download CV
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background-dark border-t border-primary/10 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
              <Film className="text-primary w-6 h-6" />
              <span className="text-xl font-black tracking-tighter uppercase text-slate-100">Giovanni</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed italic">
              "Cinematic storytelling is the art of painting with light, sound, and time."
            </p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-primary transition-colors"><Video className="w-6 h-6" /></a>
            <a href="#" className="text-slate-500 hover:text-primary transition-colors"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="text-slate-500 hover:text-primary transition-colors"><Linkedin className="w-6 h-6" /></a>
          </div>
          
          <div className="text-slate-600 text-[10px] font-bold tracking-widest uppercase">
            © 2024 Giovanni Productions. Los Angeles, CA.
          </div>
        </div>
      </footer>

      {/* Mobile Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex gap-2 border-t border-primary/20 bg-background-dark/95 backdrop-blur-lg px-4 pb-6 pt-3">
        <a href="#home" className={`flex flex-1 flex-col items-center justify-center gap-1 ${activeSection === 'home' ? 'text-primary' : 'text-slate-500'}`}>
          <Home className="w-6 h-6" />
          <p className="text-[10px] font-bold uppercase tracking-widest">Home</p>
        </a>
        <a href="#projects" className={`flex flex-1 flex-col items-center justify-center gap-1 ${activeSection === 'projects' ? 'text-primary' : 'text-slate-500'}`}>
          <Film className="w-6 h-6" />
          <p className="text-[10px] font-bold uppercase tracking-widest">Work</p>
        </a>
        <a href="#about" className={`flex flex-1 flex-col items-center justify-center gap-1 ${activeSection === 'about' ? 'text-primary' : 'text-slate-500'}`}>
          <User className="w-6 h-6" />
          <p className="text-[10px] font-bold uppercase tracking-widest">About</p>
        </a>
        <a href="#contact" className={`flex flex-1 flex-col items-center justify-center gap-1 ${activeSection === 'contact' ? 'text-primary' : 'text-slate-500'}`}>
          <MessageSquare className="w-6 h-6" />
          <p className="text-[10px] font-bold uppercase tracking-widest">Contact</p>
        </a>
      </div>
    </div>
  );
}
