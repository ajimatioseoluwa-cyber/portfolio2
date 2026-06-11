import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Shield, 
  ArrowUpRight, 
  Code, 
  Terminal, 
  Bolt, 
  FolderOpen, 
  CheckCircle2, 
  ExternalLink, 
  Mail, 
  Phone, 
  Menu, 
  X, 
  Cpu, 
  Sparkles, 
  Layers, 
  Lightbulb, 
  Globe, 
  MessageSquare, 
  FileText,
  User,
  Monitor,
  Calendar,
  Lock,
  ChevronRight
} from "lucide-react";

import { softwareProjects, hardwareProjects } from "./projects";

// Elegant image helper with fallback frames for pending user uploads
function SafeImage({ src, alt, className, ...props }) {
  const [error, setError] = useState(false);

  // If the image fails to load or hasn't been uploaded yet, show a stunning neon placeholder card
  if (error || !src) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#121b2d] to-[#0b1324] text-center border border-white/5 font-mono p-6 min-h-[180px] w-full text-xs text-[#8e98b0] relative overflow-hidden group ${className || ""}`}>
        <div className="absolute inset-0 bg-primary/2 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 space-y-2">
          <Terminal className="w-5 h-5 mx-auto text-primary/65 animate-pulse" />
          <div>
            <div className="text-[10px] tracking-widest uppercase font-extrabold text-[#dae2fd]">Image Ready</div>
            <div className="text-[9px] text-[#55699c] mt-0.5">Pending Upload</div>
          </div>
          <div className="inline-block px-2.5 py-1 bg-[#171f33] border border-white/10 rounded text-[9px] text-primary select-all">
            {src}
          </div>
        </div>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      onError={() => setError(true)}
      {...props}
    />
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Web Development",
    message: ""
  });
  const [formError, setFormError] = useState("");

  // Software Tech Filter State
  const [selectedTechFilter, setSelectedTechFilter] = useState("All");

  // Client-Side Hash Router Integration
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "software" || hash === "hardware" || hash === "about" || hash === "contact") {
        setCurrentPage(hash);
      } else {
        setCurrentPage("home");
      }
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Handle initial load

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Soft Navigation helper
  const navigateTo = (page) => {
    window.location.hash = page === "home" ? "" : page;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormError("Please fill out all fields before sending.");
      return;
    }

    // Prepare WhatsApp Redirect
    const phoneNumber = "2349048276208"; // Your number in international format
    const text = `*New Portfolio Proposal*%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Type:* ${formData.projectType}%0A*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");

    setFormError("");
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      projectType: "Web Development",
      message: ""
    });
    setFormSubmitted(false);
  };

  // Extract all distinct technologies for filtering
  const allSoftwareTechs = ["All", ...Array.from(new Set(softwareProjects.flatMap(p => p.tags.map(t => t.toLowerCase()))))];

  const filteredSoftwareProjects = selectedTechFilter === "All"
    ? softwareProjects
    : softwareProjects.filter(p => p.tags.some(t => t.toLowerCase() === selectedTechFilter.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd] font-sans selection:bg-primary-container selection:text-white flex flex-col justify-between">
      
      {/* Dynamic Background Atmospheric Layer */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-primary-container/10 ambient-glow pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-secondary-container/5 ambient-glow pointer-events-none" />

      {/* Top Professional Navigation Bar */}
      <header className="sticky top-0 w-full z-50 bg-[#0b1326]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex justify-between items-center" id="nav-wrapper">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo("home")}>
            <Shield className="text-primary w-7 h-7" />
            <span className="font-display text-2xl font-bold tracking-tight text-white">Oseoluwa</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigateTo("home")}
              className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-200 cursor-pointer ${currentPage === "home" ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-white"}`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo("software")}
              className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-200 cursor-pointer ${currentPage === "software" ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-white"}`}
            >
              Software
            </button>
            <button 
              onClick={() => navigateTo("hardware")}
              className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-200 cursor-pointer ${currentPage === "hardware" ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-white"}`}
            >
              Security & Solar
            </button>
            <button 
              onClick={() => navigateTo("about")}
              className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-200 cursor-pointer ${currentPage === "about" ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-white"}`}
            >
              About
            </button>
            <button 
              onClick={() => navigateTo("contact")}
              className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-200 cursor-pointer ${currentPage === "contact" ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-white"}`}
            >
              Contact
            </button>
          </nav>

          <div className="hidden md:block">
            <button 
              onClick={() => navigateTo("contact")}
              className="bg-primary-container text-white px-6 py-2.5 rounded-full font-semibold text-sm shadow-md hover:shadow-primary-container/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button 
            className="md:hidden text-primary p-2 focus:outline-none cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-drawer-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#171f33] border-b border-white/10"
              id="mobile-menu-drawer"
            >
              <div className="flex flex-col p-6 gap-4">
                <button 
                  onClick={() => navigateTo("home")}
                  className={`text-left p-2.5 rounded-lg cursor-pointer ${currentPage === "home" ? "bg-primary-container text-white" : "text-on-surface-variant"}`}
                >
                  Home Dashboard
                </button>
                <button 
                  onClick={() => navigateTo("software")}
                  className={`text-left p-2.5 rounded-lg cursor-pointer ${currentPage === "software" ? "bg-primary-container text-white" : "text-on-surface-variant"}`}
                >
                  Software Engineering
                </button>
                <button 
                  onClick={() => navigateTo("hardware")}
                  className={`text-left p-2.5 rounded-lg cursor-pointer ${currentPage === "hardware" ? "bg-primary-container text-white" : "text-on-surface-variant"}`}
                >
                  Security & Solar Installations
                </button>
                <button 
                  onClick={() => navigateTo("about")}
                  className={`text-left p-2.5 rounded-lg cursor-pointer ${currentPage === "about" ? "bg-primary-container text-white" : "text-on-surface-variant"}`}
                >
                  About Oseoluwa
                </button>
                <button 
                  onClick={() => navigateTo("contact")}
                  className={`text-left p-2.5 rounded-lg cursor-pointer ${currentPage === "contact" ? "bg-primary-container text-white" : "text-on-surface-variant"}`}
                >
                  Contact Form & Info
                </button>
                <button 
                  onClick={() => navigateTo("contact")}
                  className="bg-primary text-on-primary py-3 rounded-full font-bold text-center mt-2 cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Primary Dynamic Content Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-24 md:space-y-36"
            >
              
              {/* Hero Section */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
                <div className="lg:col-span-7 space-y-8 text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/20">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                    <span className="text-primary font-bold text-xs uppercase tracking-wider">Available for consultative engineering</span>
                  </div>
                  
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                    Full-Stack <br />
                    <span className="text-primary">Engineering &</span> <br />
                    Integrated <span className="text-secondary">Security</span>
                  </h1>

                  <p className="text-lg md:text-xl text-[#c3c5d8] max-w-xl font-normal leading-relaxed">
                    Hello, I'm <span className="text-[#dae2fd] font-extrabold">Oseoluwa</span>. Welcome to my professional portfolio. I am a technical systems architect specializing in secure full-stack software, security systems, and premium smart solar design.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4 items-center">
                    <button 
                      onClick={() => navigateTo("contact")}
                      className="bg-primary-container text-white px-8 py-4 rounded-full font-bold text-base flex items-center gap-2 hover:shadow-xl hover:shadow-primary-container/30 transition-all cursor-pointer"
                    >
                      Connect with Me <ArrowUpRight className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <div className="w-10 h-10 rounded-full border-2 border-[#0b1326] bg-[#171f33] flex items-center justify-center text-primary-container">
                          <Code className="w-4 h-4" />
                        </div>
                        <div className="w-10 h-10 rounded-full border-2 border-[#0b1326] bg-[#171f33] flex items-center justify-center text-secondary">
                          <Terminal className="w-4 h-4" />
                        </div>
                        <div className="w-10 h-10 rounded-full border-2 border-[#0b1326] bg-[#171f33] flex items-center justify-center text-tertiary">
                          <Bolt className="w-4 h-4" />
                        </div>
                      </div>
                      <span className="text-[#c3c5d8] text-sm font-semibold pl-2">
                        Serving clients globally
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Portrait Grid Area */}
                <div className="lg:col-span-5 relative group mt-8 lg:mt-0">
                  <div className="absolute -inset-4 bg-primary-container/20 blur-3xl rounded-full opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="relative z-10 glass-card rounded-[2.5rem] p-4 overflow-hidden border border-white/10 max-w-md mx-auto">
                    <SafeImage 
                      alt="Oseoluwa Portrait" 
                      className="w-full h-auto rounded-[2rem] object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700 shadow-2xl" 
                      src="/profile.png" 
                    />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-10 -left-6 bg-[#171f33]/95 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 shadow-2xl animate-bounce" style={{ animationDuration: "3.5s" }}>
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#dae2fd]">Verified Design Expert</span>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

             

              {/* Hybrid Stack Section */}
              <section className="space-y-10" id="experience-stack">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                  <div className="max-w-2xl text-left">
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      The Professional <span className="text-primary-container">Ecosystem.</span>
                    </h2>
                    <p className="text-base md:text-lg text-[#c3c5d8] mt-3">
                      Bridging the digital and physical realms with safety, optimization, and premium quality.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo("software")}
                    className="px-6 py-3 border border-white/15 rounded-full font-semibold text-sm hover:bg-[#2d3449] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Explore Software
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                  {/* Software Engineering Bento Component */}
                  <div className="col-span-12 md:col-span-7 bg-[#171f33] rounded-[2rem] p-8 md:p-10 border border-white/5 flex flex-col justify-between hover:border-primary/30 transition-all duration-300">
                    <div className="space-y-6 text-left">
                      <div className="w-12 h-12 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary border border-primary/20">
                        <Code className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">Software Architecture</h3>
                      <p className="text-[#c3c5d8] text-sm md:text-base leading-relaxed">
                        Design of custom user interfaces using modern tools like React, Vue, Next.js, and high-performance server structures. Crafted for clean navigation and robust client interactions.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5">
                      <div className="flex items-center gap-2.5 text-xs text-[#dae2fd]">
                        <CheckCircle2 className="w-4 h-4 text-primary" /> React & Modern Viewports
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-[#dae2fd]">
                        <CheckCircle2 className="w-4 h-4 text-primary" /> Multi-Page Layout Styling
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-[#dae2fd]">
                        <CheckCircle2 className="w-4 h-4 text-primary" /> State-Driven Interfaces
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-[#dae2fd]">
                        <CheckCircle2 className="w-4 h-4 text-primary" /> High-Contrast Typography
                      </div>
                    </div>
                  </div>

                  {/* Cyber Security Bento Component */}
                  <div className="col-span-12 md:col-span-5 bg-gradient-to-br from-[#2D6BFF] to-[#6001d1] rounded-[2rem] p-8 md:p-10 flex flex-col justify-between text-white relative overflow-hidden group">
                    <div className="relative z-10 space-y-6 text-left">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/20">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl font-bold">Systems Security</h3>
                      <p className="text-white/95 text-sm md:text-base leading-relaxed">
                        Establishing critical security guardrails. From local data vaults to rigid client authentication controls, safeguarding digital assets is integrated directly into my code patterns.
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => navigateTo("contact")}
                      className="relative z-10 w-full mt-8 py-3.5 bg-white text-[#2d6bff] rounded-xl font-bold text-sm tracking-wider uppercase shadow-lg hover:bg-opacity-95 hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      Inquire Security Audit
                    </button>
                    <div className="absolute top-4 right-4 opacity-5 pointer-events-none">
                      <Shield className="w-48 h-48 stroke-1" />
                    </div>
                  </div>

                  {/* Solar & Hardware Tech Component */}
                  <div className="col-span-12 bg-[#171f33] rounded-[2rem] p-8 md:p-12 border border-white/5 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center hover:border-tertiary/20 transition-all duration-300">
                    <div className="space-y-6 text-left">
                      <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary border border-tertiary/20">
                        <Bolt className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">Solar Technology & Systems</h3>
                      <p className="text-[#c3c5d8] text-sm md:text-base leading-relaxed">
                        Handcrafting elegant physical-to-digital infrastructure. Coordinating highly sustainable PV solar arrays, night-surveillance cameras, and remote system dashboards for ultimate energy independence.
                      </p>
                      
                      <div className="flex gap-3">
                        <span className="px-4 py-1.5 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded-full text-xs font-semibold uppercase tracking-wider">
                          Solar Panels
                        </span>
                        <span className="px-4 py-1.5 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded-full text-xs font-semibold uppercase tracking-wider">
                          Inverter Telemetry
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <SafeImage 
                        alt="Solar panels setup" 
                        className="rounded-2xl h-48 w-full object-cover border border-white/5 shadow-md hover:scale-[1.02] duration-300 pointer-events-none" 
                        src="/projects/simg1.jpg" 
                      />
                      <SafeImage 
                        alt="Hardware controller dashboard" 
                        className="rounded-2xl h-48 w-full object-cover border border-white/5 shadow-md mt-6 hover:scale-[1.02] duration-300 pointer-events-none" 
                        src="/projects/img2.jpg" 
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Selected Creations Spotlight */}
              <section className="space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <h2 className="font-display text-3xl font-extrabold text-white">Highlighted Portfolio</h2>
                  <p style={{cursor: 'pointer',}} onClick={() => navigateTo('software')} className="text-[#c3c5d8] text-sm md:text-base"><ArrowUpRight className="w-5 h-5 justify-self-center" /> Click to take a look at my core designed systems. </p>

                </div>

              </section>

              {/* Ready to Secure Future Call to Action */}
              <section className="text-center" id="cta-spotlight">
                <div className="glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center max-w-5xl mx-auto border border-white/10">
                  <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      Ready to build your digital solution?
                    </h2>
                    <p className="text-base sm:text-lg text-[#c3c5d8]">
                      If you're seeking a secure website layout, a professional tech strategy consultancy, or structured energy monitoring setups, let's create a beautiful outcome.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
                      <button 
                        onClick={() => navigateTo("contact")}
                        className="w-full sm:w-auto px-8 py-4 bg-primary text-on-primary font-bold rounded-full hover:brightness-110 shadow-lg shadow-primary/10 transition-all cursor-pointer"
                      >
                        Inquire Now
                      </button>
                      
                      <button 
                        onClick={() => navigateTo("about")}
                        className="w-full sm:w-auto px-8 py-4 bg-[#171f33] border border-white/10 hover:bg-[#2d3449] rounded-full text-white font-bold transition-all cursor-pointer"
                      >
                        My Professional Biography
                      </button>
                    </div>
                  </div>

                  <div className="absolute -top-12 -left-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
                  <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />
                </div>
              </section>

            </motion.div>
          )}

          {currentPage === "software" && (
            <motion.div
              key="software"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-16"
            >
              <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-container/10 border border-primary/25">
                  <FolderOpen className="text-primary w-4 h-4" />
                  <span className="text-primary font-bold text-xs uppercase tracking-widest">Designs Archive</span>
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white">
                  Software Portfolios &amp; Mockups
                </h1>
                <p className="text-base md:text-lg text-[#c3c5d8]">
                  Clean client dashboards, interactive search engines, and modern website interfaces designed with utmost structural precision.
                </p>
              </section>

              {/* Technologies Filter Tags */}
              <section className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
                {allSoftwareTechs.map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setSelectedTechFilter(tech)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedTechFilter === tech
                        ? "bg-primary text-[#00297a] scale-105 font-extrabold"
                        : "bg-[#171f33] text-on-surface-variant hover:bg-[#222a3d] hover:text-white border border-white/5"
                    }`}
                  >
                    {tech.charAt(0).toUpperCase() + tech.slice(1)}
                  </button>
                ))}
              </section>

              {/* Software Projects Grid */}
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredSoftwareProjects.map((p) => (
                  <div 
                    key={p.id}
                    className="glass-card rounded-[1.5rem] overflow-hidden group flex flex-col justify-between border border-white/15 hover:border-primary/45 transition-all duration-300 shadow-xl"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                      <SafeImage 
                        alt={p.title} 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" 
                        src={p.image} 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326]/60 to-transparent opacity-60" />
                      <div className="absolute top-4 left-4 bg-[#0b1326]/85 backdrop-blur-md text-primary font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border border-white/10 leading-none">
                        {p.category}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-6 text-left">
                      <div className="space-y-3">
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-primary transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-[#c3c5d8] text-sm leading-relaxed">
                          {p.description}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {p.tags.map(t => (
                            <span key={t} className="px-2 py-1 bg-surface-container text-[#dae2fd] text-[10px] font-semibold uppercase rounded">
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button 
                            onClick={() => window.open(p.liveDemoUrl, '_blank')}
                            className="flex-1 bg-primary-container text-white py-2.5 rounded-lg font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                          >
                            Live demo
                          </button>
                          
                          <button 
                            onClick={() => window.open(p.githubUrl, '_blank')}
                            className="px-3 border border-white/10 hover:bg-[#2d3449] hover:border-white/25 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-white cursor-pointer"
                          >
                            <Code className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              {/* Call out deep dive */}
              <section className="bg-[#171f33] p-10 rounded-[2rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white">Need custom interactive components?</h3>
                  <p className="text-[#c3c5d8] text-sm md:text-base max-w-xl">
                    I design tailored responsive websites with perfect layouts and dynamic state management. Let's build your design framework together.
                  </p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                  <button 
                    onClick={() => navigateTo("contact")}
                    className="flex-1 md:flex-none px-8 py-3.5 bg-primary text-on-primary font-bold rounded-full hover:brightness-105 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
                  >
                    Discuss My Design
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === "hardware" && (
            <motion.div
              key="hardware"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-16"
            >
              <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tertiary/15 border border-tertiary/20">
                  <Bolt className="text-tertiary w-4 h-4" />
                  <span className="text-tertiary font-bold text-xs uppercase tracking-widest">Hardware &amp; Security Setup</span>
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white">
                  Sustainable Security &amp; Solar Solutions
                </h1>
                <p className="text-base md:text-lg text-[#c3c5d8]">
                  Premium solar cell schematics, high-definition smart camera coordination, and integrated status tracking for absolute secure control.
                </p>
              </section>

              {/* Hardware Projects Stacked (Vertical Gallery) */}
              <section className="space-y-16">
                {hardwareProjects.map((p, idx) => (
                  <div 
                    key={p.id}
                    className={`flex flex-col lg:flex-row gap-10 items-stretch bg-[#131b2e]/30 p-6 md:p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all ${
                      idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="w-full lg:w-1/2 aspect-video overflow-hidden rounded-2xl relative border border-white/5">
                      <SafeImage 
                        alt={p.title} 
                        className="w-full h-full object-cover hover:scale-[1.01] duration-700 select-none" 
                        src={p.image} 
                      />
                      <div className="absolute inset-0 bg-[#0b1326]/30" />
                      <div className="absolute bottom-4 left-4 bg-[#0b1326]/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                        <Bolt className="text-tertiary w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider text-white">{p.category}</span>
                      </div>
                    </div>

                    <div className="w-full lg:w-1/2 flex flex-col justify-between text-left py-2 space-y-6">
                      <div className="space-y-4">
                        <span className="text-tertiary text-xs font-bold uppercase tracking-widest">System Model {idx + 1}</span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">{p.title}</h3>
                        <p className="text-[#c3c5d8] text-sm md:text-base leading-relaxed">
                          {p.description}
                        </p>
                      </div>

                      <div className="space-y-6">
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map(t => (
                            <span key={t} className="px-3 py-1 bg-surface-container text-[#dae2fd] text-xs font-medium rounded-lg">
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-4 pt-2">
                          <button 
                            onClick={() => navigateTo("contact")}
                            className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                          >
                            Get Spec Sheet
                          </button>
                          
                          <button 
                            onClick={() => navigateTo("contact")}
                            className="bg-surface-container hover:bg-[#2d3449] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider border border-white/5 transition-all text-center cursor-pointer"
                          >
                            Receive Estimates
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              {/* Hardware CTA panel */}
              <section className="bg-gradient-to-tr from-[#131b2e] to-[#171f33] p-8 md:p-16 rounded-[3rem] border border-white/5 relative overflow-hidden text-center max-w-4xl mx-auto">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-tertiary/10 blur-[130px] pointer-events-none" />
                <div className="relative z-10 space-y-6">
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white">Need high grade technical design?</h3>
                  <p className="text-[#c3c5d8] text-sm md:text-base max-w-xl mx-auto">
                    From solar inverter analytics databases to robust CCTV night perimeters, I focus on premium safety layouts and secure remote feeds.
                  </p>
                  <div className="pt-4 flex flex-col md:flex-row gap-4 justify-center items-center">
                    <button 
                      onClick={() => navigateTo("contact")}
                      className="px-8 py-3.5 bg-primary text-on-primary font-bold rounded-xl active:scale-95 transition-transform cursor-pointer"
                    >
                      Book Technical Consultation
                    </button>
                    <span className="text-on-surface-variant text-sm">
                      or reach out to <a href="mailto:ajimatioseoluwa5@gmail.com" className="text-primary underline">ajimatioseoluwa5@gmail.com</a>
                    </span>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-20"
            >
              
              {/* Profile Bio block */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
                <div className="lg:col-span-5 relative">
                  <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full" />
                  <div className="relative z-10 bg-[#171f33] p-4 rounded-3xl border border-white/5 shadow-2xl skew-y-1">
                    <SafeImage 
                      alt="Oseoluwa profile configuration" 
                      className="w-full h-auto rounded-2xl object-cover grayscale-[20%] hover:grayscale-0 duration-500" 
                      src="/bio.jpg"
                    />
                    <div className="pt-4 text-center">
                      <h4 className="font-display font-bold text-white text-lg">Oseoluwa</h4>
                      <p className="text-xs text-primary font-bold uppercase tracking-wider mt-1">Security Systems &amp; Software Strategist</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 text-left space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                    <User className="text-primary w-4 h-4" />
                    <span className="text-primary font-bold text-xs uppercase tracking-widest">My Biography</span>
                  </div>
                  
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                    Mastering Codes &amp; Dynamic Interfaces
                  </h2>

                  <p className="text-base md:text-lg text-[#c3c5d8] leading-relaxed">
                    My focus is crafting top-tier web solutions and premium security architecture. I build high-fidelity, responsive layouts designed with precise typography, smooth negative transitions, and highly resilient client databases.
                  </p>

                  <p className="text-[#c3c5d8] text-sm md:text-base leading-relaxed">
                    Every web panel and telemetry script I write adheres to modern coding structures, lightning-fast rendering ratios, and absolute safety guidelines. I believe clean interfaces and secure design elements define superior user experiences.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="bg-[#171f33] p-4 rounded-xl border border-white/5 space-y-2">
                      <div className="text-primary font-bold text-xs uppercase tracking-wider">Methodology</div>
                      <p className="text-[#dae2fd] text-xs font-semibold">Atomic layout, clear navigation state, polished typography.</p>
                    </div>
                    <div className="bg-[#171f33] p-4 rounded-xl border border-white/5 space-y-2">
                      <div className="text-secondary font-bold text-xs uppercase tracking-wider">Core Targets</div>
                      <p className="text-[#dae2fd] text-xs font-semibold">99.8% optimize, client security loops, aesthetic balance.</p>
                    </div>
                    <div className="bg-[#171f33] p-4 rounded-xl border border-white/5 space-y-2">
                      <div className="text-[#ffb596] font-bold text-xs uppercase tracking-wider">Operational Area</div>
                      <p className="text-[#dae2fd] text-xs font-semibold">Web dashboards, smart camera installations, solar installations.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Technical Specialties Grid */}
              <section className="space-y-8">
                <h3 className="font-display text-2xl font-bold text-white text-center">Professional Capabilities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-[#171f33] p-6 rounded-2xl border border-white/5 space-y-4 text-left">
                    <Code className="text-primary w-8 h-8" />
                    <h4 className="font-display font-extrabold text-white text-lg">Web Viewports</h4>
                    <p className="text-xs text-[#c3c5d8] leading-relaxed">
                      Custom responsive layouts leveraging React, state-driven navigation, clean flex spaces, and adaptive bento components.
                    </p>
                  </div>

                  <div className="bg-[#171f33] p-6 rounded-2xl border border-white/5 space-y-4 text-left">
                    <Terminal className="text-secondary w-8 h-8" />
                    <h4 className="font-display font-extrabold text-white text-lg">Server Control</h4>
                    <p className="text-xs text-[#c3c5d8] leading-relaxed">
                      Clean REST integrations, express routing mechanisms, secure client handshakes, and responsive metadata structures.
                    </p>
                  </div>

                  <div className="bg-[#171f33] p-6 rounded-2xl border border-white/5 space-y-4 text-left">
                    <Lock className="text-[#ffb596] w-8 h-8" />
                    <h4 className="font-display font-extrabold text-white text-lg">System Hardening</h4>
                    <p className="text-xs text-[#c3c5d8] leading-relaxed">
                      Rigid client-side environment secrets, state verification tokens, and zero trust standard navigation perimeters.
                    </p>
                  </div>

                  <div className="bg-[#171f33] p-6 rounded-2xl border border-white/5 space-y-4 text-left">
                    <Bolt className="text-primary w-8 h-8" />
                    <h4 className="font-display font-extrabold text-white text-lg">Smart Solar Panels</h4>
                    <p className="text-xs text-[#c3c5d8] leading-relaxed">
                      PV panel arrangements, night-vision CCTV alarm setups, and custom digital hardware monitor panels with smooth charts.
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-16"
            >
              
              <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-container/10 border border-primary/20">
                  <MessageSquare className="text-primary w-4 h-4" />
                  <span className="text-primary font-bold text-xs uppercase tracking-widest">Connect Proposal</span>
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white">
                  Let's Customize Your Website
                </h1>
                <p className="text-base md:text-lg text-[#c3c5d8]">
                  Whether you're looking for high-performance responsive web layouts, custom digital dashboards, or system consulting audits, I'm here to build perfection.
                </p>
              </section>

              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Contact Form Column */}
                <div className="lg:col-span-7 bg-[#171f33] p-8 md:p-10 rounded-2xl border border-white/5 shadow-xl text-left">
                  {formSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center text-center p-8 space-y-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-primary-container/15 border-2 border-primary flex items-center justify-center text-primary">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-bold text-white">Strategic Proposal Logged</h3>
                        <p className="text-sm text-[#c3c5d8]">
                          Thank you for connecting, <span className="text-primary font-bold">{formData.name}</span>! Oseoluwa will review your project parameters and respond within 24 operational hours.
                        </p>
                      </div>
                      <button 
                        onClick={resetForm}
                        className="px-6 py-2.5 bg-primary text-on-primary font-bold text-xs uppercase tracking-wider rounded-lg hover:brightness-105 transition-all cursor-pointer"
                      >
                        Submit another proposal
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-[#dae2fd] block">
                            Full Name
                          </label>
                          <input 
                            type="text" 
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-[#0b1326] border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-medium"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-[#dae2fd] block">
                            Email Address
                          </label>
                          <input 
                            type="email" 
                            required
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-[#0b1326] border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#dae2fd] block">
                          Project Type
                        </label>
                        <select 
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full bg-[#0b1326] border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary transition-all font-medium h-[50px] cursor-pointer"
                        >
                          <option>Web Development</option>
                          <option>Security Audit</option>
                          <option>Solar Estimation</option>
                          <option>General Question</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#dae2fd] block">
                          Brief Message
                        </label>
                        <textarea 
                          rows={4}
                          required
                          placeholder="Tell me about your custom responsive website parameters..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-[#0b1326] border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-medium resize-none"
                        />
                      </div>

                      {formError && (
                        <p className="text-xs text-[#ffb4ab] font-bold">{formError}</p>
                      )}

                      <button 
                        type="submit"
                        className="w-full h-14 bg-primary-container text-white rounded-lg font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-lg shadow-primary-container/20"
                      >
                        Send Proposal
                      </button>
                    </form>
                  )}
                </div>

                {/* Info Connect Column */}
                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#171f33] border border-white/5 flex flex-col justify-between min-h-[450px]">
                  {/* Background graphic */}
                  <div className="absolute inset-0 z-0 select-none pointer-events-none">
                    <SafeImage 
                      alt="Technical trace circuitry" 
                      className="w-full h-full object-cover opacity-15" 
                      src="/projects/ai-landing.png" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171f33] via-[#171f33]/60 to-transparent" />
                  </div>

                  <div className="relative z-10 p-8 md:p-10 flex flex-col h-full justify-between space-y-12 text-left">
                    <div className="space-y-4">
                      <h3 className="font-display text-2xl font-bold text-white">Direct Dispatch</h3>
                      <p className="text-xs text-[#c3c5d8] leading-relaxed">
                        I respond to developer communications and high-grade layout requests within 24 operational hours.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center gap-4 group">
                        <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary-container group-hover:text-white transition-all">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Email Inbox</p>
                          <a href="mailto:ajimatioseoluwa5@gmail.com" className="text-white hover:text-primary font-semibold text-sm">
                            ajimatioseoluwa5@gmail.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 group">
                        <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary-container group-hover:text-white transition-all">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Secure Tel</p>
                          <span className="text-white font-semibold text-sm">
                            09048276208
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5 text-left space-y-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Social Networks</p>
                      <div className="flex flex-wrap gap-2">
                        <a 
                          href="https://x.com/AjmatiOse?t=1v_VrLvjBX4mVwjKmWPR5w&s=08" 
                          className="flex items-center gap-2 bg-[#0b1326] border border-white/5 px-4 py-2 rounded-lg text-xs font-semibold hover:bg-primary-container hover:text-white transition-all duration-200 cursor-pointer"
                        >
                          Twitter <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a 
                          href="https://github.com/ajimatioseoluwa-cyber" 
                          className="flex items-center gap-2 bg-[#0b1326] border border-white/5 px-4 py-2 rounded-lg text-xs font-semibold hover:bg-primary-container hover:text-white transition-all duration-200 cursor-pointer"
                        >
                          GitHub <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a 
                          href="https://wa.me/qr/6HMCVH7CJYAFM1" 
                          className="flex items-center gap-2 bg-[#0b1326] border border-white/5 px-4 py-2 rounded-lg text-xs font-semibold hover:bg-primary-container hover:text-white transition-all duration-200 cursor-pointer"
                        >
                          WhatsApp <MessageSquare className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Corporate Professional Footer */}
      <footer className="w-full bg-[#060e20] border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <Shield className="text-primary w-5 h-5" />
              <span className="font-display font-bold text-white text-lg">Oseoluwa</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Elevating digital experiences via professional website portfolios &amp; layouts.
            </p>
            <p className="text-[11px] text-on-surface-variant/70">
              ajimatioseoluwa5@gmail.com
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex flex-wrap justify-center gap-6">
              <button onClick={() => navigateTo("home")} className="text-xs text-[#c3c5d8] hover:text-primary transition-colors uppercase tracking-wider font-semibold cursor-pointer">Home</button>
              <button onClick={() => navigateTo("software")} className="text-xs text-[#c3c5d8] hover:text-primary transition-colors uppercase tracking-wider font-semibold cursor-pointer">Software</button>
              <button onClick={() => navigateTo("hardware")} className="text-xs text-[#c3c5d8] hover:text-primary transition-colors uppercase tracking-wider font-semibold cursor-pointer">Security</button>
              <button onClick={() => navigateTo("about")} className="text-xs text-[#c3c5d8] hover:text-primary transition-colors uppercase tracking-wider font-semibold cursor-pointer">About</button>
              <button onClick={() => navigateTo("contact")} className="text-xs text-[#c3c5d8] hover:text-primary transition-colors uppercase tracking-wider font-semibold cursor-pointer">Contact</button>
            </div>
            <p className="text-xs text-on-surface-variant/60">
              &copy; {new Date().getFullYear()} Oseoluwa. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
