import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from 'motion/react';
import { ArrowRight, Instagram, Linkedin, Mail, X } from 'lucide-react';
import Scene from './components/Scene';

const PROJECTS = [
  {
    id: 'glass-pavilion',
    title: "The Glass Pavilion",
    category: "Residential",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    description: "Set within a dense forest, The Glass Pavilion is an exploration of transparency and structural minimalism. The design dissolves the boundary between interior and exterior, allowing the surrounding landscape to become the primary spatial definer. A floating steel roof provides shelter while maintaining a delicate footprint on the earth.",
    role: "Lead Architect & Interior Design",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop"
    ]
  },
  {
    id: 'brutalist-echo',
    title: "Brutalist Echo",
    category: "Cultural",
    year: "2024",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
    description: "A contemporary art museum that pays homage to mid-century brutalism while introducing modern light-gathering techniques. The board-formed concrete walls act as a thermal mass, while deep skylights wash the galleries in diffuse, indirect sunlight, creating an ideal environment for large-scale installations.",
    role: "Principal Architect",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541888078864-282126861803?q=80&w=2070&auto=format&fit=crop"
    ]
  },
  {
    id: 'urban-canopy',
    title: "Urban Canopy",
    category: "Commercial",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    description: "Reimagining the corporate headquarters as a vertical forest. Urban Canopy integrates extensive biophilic design elements, featuring staggered terraces that host over 50 species of native plants. The building acts as a green lung for the city district while providing dynamic, health-focused workspaces.",
    role: "Architectural Design & Sustainability Consultant",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop"
    ]
  },
  {
    id: 'minimalist-retreat',
    title: "Minimalist Retreat",
    category: "Residential",
    year: "2022",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    description: "A coastal getaway designed as a sanctuary of silence. Using a restricted palette of local stone, pale oak, and lime plaster, the house directs focus outward to the sea. The architecture is intentionally quiet, serving as a backdrop to the changing light and weather of the coastline.",
    role: "Architect & Project Manager",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=2070&auto=format&fit=crop"
    ]
  }
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#f5f2ed] text-[#1a1a1a] selection:bg-[#1a1a1a] selection:text-[#f5f2ed]">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#f5f2ed]/85 backdrop-blur-md border-b border-[#1a1a1a]/10 py-4 text-[#1a1a1a]' : 'bg-transparent py-6 md:py-12 text-[#f5f2ed] mix-blend-difference'}`}>
        <div className="flex justify-between items-center px-6 md:px-12">
          <div className="text-xs md:text-sm font-medium tracking-widest uppercase">Studio Architecture</div>
          <div className="flex gap-4 md:gap-8 text-[10px] md:text-xs font-medium tracking-widest uppercase">
            <a href="#projects" className="hover:opacity-70 transition-opacity">Projects</a>
            <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
            <a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden">
        {/* 3D Canvas Background */}
        <div className="absolute inset-0 z-0 pointer-events-none md:pointer-events-auto">
          <Canvas dpr={[1, 2]} camera={{ position: [0, 2, 10], fov: 45 }}>
            <Suspense fallback={null}>
              <Scene />
              <Environment preset="city" />
              <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />
            </Suspense>
          </Canvas>
        </div>

        {/* Hero Content */}
        <motion.div 
          style={{ y, opacity }}
          className="relative z-10 px-6 md:px-12 mt-24 md:mt-0 pointer-events-none"
        >
          <h1 className="serif text-6xl md:text-[12vw] leading-[0.9] md:leading-[0.85] tracking-tighter font-light">
            Space &<br />
            <span className="italic">Structure</span>
          </h1>
          <div className="mt-8 md:mt-24 max-w-md">
            <p className="text-sm md:text-base leading-relaxed opacity-80">
              We design spaces that breathe, structures that endure, and environments that elevate the human experience. A multidisciplinary architecture practice based in London.
            </p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-12 left-6 md:left-12 z-10 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-16 bg-[#1a1a1a] opacity-30" />
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-20 bg-[#f5f2ed] py-20 md:py-32 px-6 md:px-12 border-t border-[#1a1a1a]/10">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 md:mb-24 gap-4">
          <h2 className="serif text-5xl md:text-7xl font-light tracking-tighter">Selected<br className="hidden md:block"/><span className="italic">Works</span></h2>
          <span className="text-xs tracking-widest uppercase opacity-50 mb-2">(2022—2026)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-32">
          {PROJECTS.map((project, index) => (
            <ProjectCard 
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
              className={index % 2 !== 0 ? "md:mt-32" : ""}
            />
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="about" className="relative z-20 bg-[#1a1a1a] text-[#f5f2ed] py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="serif text-3xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tighter"
          >
            "Architecture is the learned game, correct and magnificent, of forms assembled in the <span className="italic text-gray-400">light</span>."
          </motion.h3>
          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-left">
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-4 opacity-50">01. Context</h4>
              <p className="text-sm leading-relaxed opacity-80">Every project begins with a deep reading of its context. We believe buildings should belong to their place, responding to climate, culture, and history.</p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-4 opacity-50">02. Materiality</h4>
              <p className="text-sm leading-relaxed opacity-80">We favor materials that age gracefully and express their true nature. Concrete, timber, stone, and steel form the vocabulary of our practice.</p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-4 opacity-50">03. Light</h4>
              <p className="text-sm leading-relaxed opacity-80">Light is our primary building material. We sculpt spaces to capture, diffuse, and reflect natural light, creating atmospheres that shift throughout the day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative z-20 bg-[#f5f2ed] pt-20 md:pt-32 pb-8 md:pb-12 px-6 md:px-12 border-t border-[#1a1a1a]/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-20 md:mb-32">
          <div>
            <h2 className="serif text-5xl md:text-8xl font-light tracking-tighter mb-6 md:mb-8">Let's<br/><span className="italic">Talk</span></h2>
            <a href="mailto:hello@studio.com" className="inline-flex items-center gap-4 text-xl border-b border-[#1a1a1a] pb-2 hover:opacity-70 transition-opacity">
              hello@studio.com <ArrowRight size={20} />
            </a>
          </div>
          <div className="flex flex-col justify-end md:items-end gap-8">
            <div className="text-sm md:text-right">
              <p className="font-medium mb-2">London Studio</p>
              <p className="opacity-70">123 Architecture Row<br/>London, EC1A 1BB<br/>United Kingdom</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-70 transition-opacity"><Instagram size={20} /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Linkedin size={20} /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Mail size={20} /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#1a1a1a]/10 text-xs uppercase tracking-widest opacity-50">
          <p>© 2026 Studio Architecture</p>
          <p className="mt-4 md:mt-0">Design & Code by AI Studio</p>
        </div>
      </footer>

      {/* Project Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ project, index, onClick, className = "" }: { project: typeof PROJECTS[0], index: number, onClick: () => void, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
      className={`group cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-gray-200">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          src={project.image} 
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="serif text-2xl mb-1">{project.title}</h3>
          <p className="text-xs uppercase tracking-widest opacity-50">{project.category}</p>
        </div>
        <span className="text-xs font-medium">{project.year}</span>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: typeof PROJECTS[0], onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: "0%" }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="fixed inset-0 z-[100] bg-[#f5f2ed] overflow-y-auto text-[#1a1a1a]"
    >
      <button 
        onClick={onClose}
        className="fixed top-4 right-4 md:top-12 md:right-12 z-50 p-3 md:p-4 bg-[#1a1a1a] text-[#f5f2ed] rounded-full hover:scale-110 transition-transform shadow-lg"
      >
        <X size={20} className="md:w-6 md:h-6" />
      </button>

      <div className="w-full h-[40vh] md:h-[80vh] relative">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-8">
            <h2 className="serif text-4xl md:text-7xl font-light tracking-tighter mb-6 md:mb-8">{project.title}</h2>
            <p className="text-base md:text-xl leading-relaxed opacity-80">{project.description}</p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-6 md:gap-8 pt-6 md:pt-4 border-t md:border-t-0 md:border-l border-[#1a1a1a]/10 md:pl-12">
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-1 md:mb-2 opacity-50">Role</h4>
              <p className="font-medium text-sm md:text-base">{project.role}</p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-1 md:mb-2 opacity-50">Category</h4>
              <p className="font-medium text-sm md:text-base">{project.category}</p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-1 md:mb-2 opacity-50">Year</h4>
              <p className="font-medium text-sm md:text-base">{project.year}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-32 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {project.gallery.map((img, i) => (
            <div key={i} className={`relative aspect-[4/3] ${i % 2 !== 0 ? 'md:mt-24' : ''}`}>
              <img src={img} alt={`${project.title} detail ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
