"use client";

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  ShieldCheck, 
  Globe, 
  Lightbulb, 
  ArrowRight, 
  ChevronRight,
  Layers,
  Activity,
  Droplet,
  FileText,
  Cpu,
  X,
  Info
} from 'lucide-react';
import Image from 'next/image';

// --- Components ---

const Trace = ({ 
  d, 
  color = "blue", 
  delay = 0, 
  duration = 4, 
  reverse = false 
}: { 
  d: string; 
  color?: "blue" | "cyan" | "copper"; 
  delay?: number; 
  duration?: number; 
  reverse?: boolean;
}) => {
  const colors = {
    blue: "#3b82f6",
    cyan: "#22d3ee",
    copper: "#f59e0b"
  };
  const strokeColor = colors[color];
  const filterId = `url(#glow-${color})`;

  return (
    <g>
      {/* Base track */}
      <path d={d} fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.5" />
      {/* Animated pulse */}
      <motion.path
        d={d}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter={filterId}
        initial={{ pathLength: 0.15, pathOffset: reverse ? 1 : 0, opacity: 0 }}
        animate={{ 
          pathOffset: reverse ? [1, -0.15] : [-0.15, 1],
          opacity: [0, 1, 1, 0]
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          delay,
          times: [0, 0.1, 0.9, 1]
        }}
      />
    </g>
  );
};

const BackgroundTraces = ({ paths, className = "" }: { paths: any[], className?: string }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 1920 6000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-copper" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        {paths.map((p, i) => (
          <Trace key={i} {...p} />
        ))}
      </svg>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-transparent">
      {/* Background Grid & Pulses */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6">
              <Activity className="w-4 h-4" />
              <span>Precision Engineering</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Engineered for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Core of Power</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Premium transformer insulating materials, winding wires, and chemicals for high-reliability electrical infrastructure.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)] flex items-center gap-2">
                Explore Solutions <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-all">
                Technical Specs
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-blue-50 rounded-2xl rotate-3 animate-pulse opacity-50 blur-3xl" />
              <div className="absolute inset-4 border border-slate-200 rounded-2xl rotate-12" />
              <div className="absolute inset-12 border border-slate-100 rounded-2xl -rotate-6" />
              
              <Image 
                src="https://picsum.photos/seed/transformer/800/800" 
                alt="Transformer Core" 
                fill 
                className="object-cover rounded-2xl mix-blend-multiply opacity-90 p-8"
              />
              
              {/* Overlay SVG angular shapes */}
              <svg className="absolute inset-0 w-full h-full animate-[spin_60s_linear_infinite]">
                <polygon points="30%,5% 70%,5% 95%,30% 95%,70% 70%,95% 30%,95% 5%,70% 5%,30%" stroke="#cbd5e1" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                <polygon points="35%,15% 65%,15% 85%,35% 85%,65% 65%,85% 35%,85% 15%,65% 15%,35%" stroke="#0ea5e9" strokeWidth="2" fill="none" strokeDasharray="100 20" opacity="0.5" />
                <polygon points="40%,25% 60%,25% 75%,40% 75%,60% 60%,75% 40%,75% 25%,60% 25%,40%" stroke="#22d3ee" strokeWidth="1" fill="none" strokeDasharray="10 10" opacity="0.3" />
              </svg>
              
              {/* Connecting nodes */}
              <div className="absolute top-1/4 -left-4 w-8 h-8 bg-white border-2 border-blue-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                <div className="w-2 h-2 bg-blue-500 rounded-sm animate-ping" />
              </div>
              <div className="absolute bottom-1/4 -right-4 w-8 h-8 bg-white border-2 border-cyan-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                <div className="w-2 h-2 bg-cyan-500 rounded-sm animate-ping" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section className="py-24 bg-white relative shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
            <Image 
              src="https://picsum.photos/seed/manufacturing/800/600" 
              alt="Manufacturing Process" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply" />
            {/* Overlay Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:2rem_2rem]" />
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
              The Anatomy of Reliability
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              For over four decades, we have engineered the critical components that keep the world&apos;s power grids running. Our materials are designed at the molecular level to withstand extreme thermal and electrical stress.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              From high-dielectric insulation papers to precision-drawn winding wires, every product is a testament to uncompromising quality and technical excellence.
            </p>
            
            <div className="flex items-center gap-4 text-blue-600 font-medium cursor-pointer hover:text-blue-700 transition-colors">
              <span className="w-12 h-[1px] bg-blue-600" />
              Read our full story
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductsSection = () => {
  const products = [
    { title: "Insulating Materials", icon: Layers, desc: "High-dielectric strength materials for core and coil insulation, ensuring maximum safety margins." },
    { title: "Winding Wires", icon: Activity, desc: "Precision-drawn copper and aluminum wires with advanced enamel coatings for optimal conductivity." },
    { title: "Transformer Chemicals", icon: Droplet, desc: "High-grade insulating oils and resin systems for superior thermal management and longevity." },
    { title: "Insulation Papers", icon: FileText, desc: "Thermally upgraded kraft papers and pressboards designed for long-term reliability under stress." }
  ];

  return (
    <section className="py-24 bg-transparent relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
            Core Components
          </h2>
          <p className="text-lg text-slate-600">
            A comprehensive portfolio of materials engineered for high-performance transformers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <div key={idx} className="group relative bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-blue-200 transition-colors overflow-hidden cursor-pointer">
              {/* Hover Pulse Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-slate-200">
                <motion.div 
                  className="h-full bg-blue-500 w-0 group-hover:w-full transition-all duration-500 ease-out shadow-[0_0_10px_#3b82f6]"
                />
              </div>
              
              <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300">
                <product.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3">
                {product.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {product.desc}
              </p>
              
              <div className="mt-6 flex items-center text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                View Specifications <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUsSection = () => {
  const features = [
    { title: "Uncompromising Quality", icon: ShieldCheck, desc: "ISO 9001 certified manufacturing processes with 100% batch testing." },
    { title: "Technical Expertise", icon: Cpu, desc: "In-house engineering team providing custom material solutions." },
    { title: "Global Supply Chain", icon: Globe, desc: "Strategic distribution hubs ensuring uninterrupted supply worldwide." },
    { title: "Advanced R&D", icon: Lightbulb, desc: "Continuous innovation in thermal management and dielectric materials." }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
              The Standard of Excellence
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              We don&apos;t just supply materials; we partner with manufacturers to build more efficient, reliable, and longer-lasting transformers.
            </p>
          </div>
          
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex gap-4 items-start hover:shadow-md transition-shadow">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  const stats = [
    { value: "40+", label: "Years Experience" },
    { value: "10k+", label: "Projects Powered" },
    { value: "50+", label: "Countries Served" },
    { value: "100%", label: "Quality Tested" }
  ];

  return (
    <section className="py-24 bg-slate-900/95 relative overflow-hidden text-white backdrop-blur-sm">
      {/* Glowing background effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="relative">
              {/* Node dot */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-sm rotate-45 shadow-[0_0_10px_#3b82f6]" />
              <div className="text-4xl md:text-5xl font-display font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
                {stat.value}
              </div>
              <div className="text-slate-400 font-medium tracking-wide uppercase text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CtaSection = () => {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-sm rotate-45 bg-blue-50 text-blue-600 mb-8 shadow-[0_0_30px_rgba(37,99,235,0.2)] relative">
          <Zap className="w-8 h-8 relative z-10 -rotate-45" />
          <div className="absolute inset-0 rounded-sm border border-blue-200 animate-ping" />
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
          Ready to Power Your Next Project?
        </h2>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Connect with our engineering team to discuss your specific material requirements and technical specifications.
        </p>
        <button className="px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition-all shadow-xl hover:shadow-2xl flex items-center gap-2 mx-auto">
          Contact Engineering Sales <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200 text-center text-slate-500">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-blue-600" />
          <span className="font-display font-bold text-slate-900 text-xl">VoltFlow</span>
        </div>
        <p className="mb-6">Precision Industrial Materials</p>
        <div className="flex justify-center gap-6 text-sm">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
        <div className="mt-12 text-sm opacity-60">
          &copy; {new Date().getFullYear()} VoltFlow Industrial. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const DesignSpecsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-display font-bold text-slate-900">Design Specifications & Concepts</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>
        <div className="p-8 space-y-12">
          
          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b pb-2">1. Homepage Visual Concepts</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h4 className="font-bold text-blue-600 mb-2">Concept A: The Power Grid (Implemented)</h4>
                <p className="text-sm text-slate-600">Focuses on the flow of energy. Uses subtle animated lines (current) connecting sections. Light theme with electrical blue accents.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">Concept B: The Blueprint</h4>
                <p className="text-sm text-slate-600">A highly technical, schematic-driven design. Uses grid backgrounds, monospaced typography for data points, and isometric illustrations.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">Concept C: The Material Core</h4>
                <p className="text-sm text-slate-600">Focuses on physical products. Macro photography of copper wires and insulation papers, with UI elements that feel layered like insulation.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b pb-2">2. Section Structure Layouts</h3>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li><strong>Hero:</strong> Value proposition & primary current flow origin.</li>
              <li><strong>About:</strong> Company legacy & manufacturing precision.</li>
              <li><strong>Products:</strong> Categorized grid with hover-activated current paths.</li>
              <li><strong>Features:</strong> Why Choose Us (Quality, Global, Tech).</li>
              <li><strong>Stats:</strong> Data-driven proof points (Dark section for contrast).</li>
              <li><strong>CTA:</strong> Final conversion point with converging current lines.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b pb-2">3. Color Palette (Light Theme)</h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2"><div className="w-8 h-8 rounded bg-white border border-slate-200"></div><span className="text-sm">White (#FFFFFF)</span></div>
              <div className="flex items-center gap-2"><div className="w-8 h-8 rounded bg-slate-50 border border-slate-200"></div><span className="text-sm">Light Grey (#F8FAFC)</span></div>
              <div className="flex items-center gap-2"><div className="w-8 h-8 rounded bg-slate-900"></div><span className="text-sm">Dark Navy (#0F172A)</span></div>
              <div className="flex items-center gap-2"><div className="w-8 h-8 rounded bg-blue-600"></div><span className="text-sm">Electrical Blue (#2563EB)</span></div>
              <div className="flex items-center gap-2"><div className="w-8 h-8 rounded bg-cyan-400"></div><span className="text-sm">Soft Cyan (#22D3EE)</span></div>
              <div className="flex items-center gap-2"><div className="w-8 h-8 rounded bg-amber-500"></div><span className="text-sm">Copper (#F59E0B)</span></div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b pb-2">4 & 5. Animations & SVG Flow Concepts</h3>
            <div className="space-y-4 text-sm text-slate-600">
              <p><strong>Current Flow:</strong> Implemented using <code>framer-motion</code> to translate a gradient <code>div</code> across a 1px track, simulating a pulse of electricity without heavy SVG filters.</p>
              <p><strong>Hover States:</strong> Top borders of product cards expand from 0 to 100% width to simulate a circuit closing when interacted with.</p>
              <p><strong>SVG Concepts:</strong> Linear tracks mimicking PCB traces, converging nodes at the CTA, and continuous trunk lines connecting sections.</p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b pb-2">6 & 7. UI Layout & Implementation</h3>
            <div className="space-y-4 text-sm text-slate-600">
              <p><strong>Implementation:</strong> Built with Next.js, Tailwind CSS, and Framer Motion. The <code>BackgroundTraces</code> component uses SVG paths with <code>framer-motion</code> to animate angular, circuit-like lines, providing precise control over the flow of energy.</p>
              <p><strong>Typography:</strong> Space Grotesk for headings (engineering feel) and Inter for body copy (readability).</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default function Page() {
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);

  // Define continuous paths that span across the entire page height (approx 6000px)
  const globalPaths = [
    // Main central trunk (Blue)
    { d: "M 960 -100 L 960 400 L 860 500 L 860 1500 L 960 1600 L 960 2800 L 1060 2900 L 1060 3800 L 960 3900 L 960 5500", color: "blue" as const, delay: 0, duration: 15 },
    
    // Left side trace (Cyan)
    { d: "M 200 -100 L 200 800 L 300 900 L 300 2000 L 150 2150 L 150 3200 L 400 3450 L 400 4500 L 200 4700 L 200 5500", color: "cyan" as const, delay: 2, duration: 18 },
    
    // Right side trace (Copper)
    { d: "M 1720 -100 L 1720 600 L 1620 700 L 1620 1800 L 1800 1980 L 1800 3000 L 1500 3300 L 1500 4200 L 1720 4420 L 1720 5500", color: "copper" as const, delay: 1, duration: 16 },
    
    // Horizontal connectors
    { d: "M -100 850 L 300 850 L 400 950 L 860 950", color: "cyan" as const, delay: 5, duration: 4 },
    { d: "M 2000 1800 L 1620 1800 L 1520 1900 L 960 1900", color: "copper" as const, delay: 7, duration: 5, reverse: true },
    { d: "M -100 3450 L 400 3450 L 500 3550 L 1060 3550", color: "blue" as const, delay: 9, duration: 6 },
    { d: "M 2000 4200 L 1500 4200 L 1400 4300 L 960 4300", color: "cyan" as const, delay: 11, duration: 5, reverse: true }
  ];

  return (
    <main className="min-h-screen relative bg-slate-50">
      <BackgroundTraces paths={globalPaths} className="z-0 opacity-40 mix-blend-multiply" />
      
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <WhyChooseUsSection />
        <StatsSection />
        <CtaSection />
        <Footer />
      </div>
      
      <DesignSpecsModal isOpen={isSpecsOpen} onClose={() => setIsSpecsOpen(false)} />
      
      <button 
        onClick={() => setIsSpecsOpen(true)}
        className="fixed bottom-6 right-6 px-6 py-3 bg-slate-900 text-white rounded-full shadow-2xl hover:bg-slate-800 transition-colors flex items-center gap-2 z-40 font-medium"
      >
        <Info className="w-5 h-5" />
        View Design Specs
      </button>
    </main>
  );
}
