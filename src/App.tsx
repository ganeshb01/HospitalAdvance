import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Shield, Award, Users, Activity, Star, 
  MapPin, Phone, MessageSquare, AlertCircle, ChevronRight, 
  Clock, CheckCircle, Flame, ArrowUpRight, Search, HeartPulse, Menu, X
} from "lucide-react";
import { DOCTORS } from "./data/doctors";
import { SEO_PAGES, SEOPageData } from "./data/seoPages";
import BookingSystem from "./components/BookingSystem";
import ContactPage from "./components/ContactPage";
import SEOLandingPage from "./components/SEOLandingPage";
import StickyBottomBar from "./components/StickyBottomBar";

type ActiveView = "home" | "booking" | "contact" | "seo-page";

export default function App() {
  const [view, setView] = useState<ActiveView>("home");
  const [currentDiseaseSlug, setCurrentDiseaseSlug] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Track scroll position to trigger sticky header styles
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (targetView: ActiveView, diseaseSlug?: string) => {
    setView(targetView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    if (targetView === "seo-page" && diseaseSlug) {
      setCurrentDiseaseSlug(diseaseSlug);
    }
  };

  const handleDirectBook = (diseaseSlug?: string) => {
    if (diseaseSlug) {
      setCurrentDiseaseSlug(diseaseSlug);
    } else {
      setCurrentDiseaseSlug("");
    }
    setView("booking");
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredDiseases = Object.values(SEO_PAGES).filter(disease => 
    disease.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    disease.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
    disease.h1.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="app-root-container" className="min-h-screen bg-white font-sans antialiased text-slate-800 pb-16 md:pb-0">
      
      {/* 24/7 Red Sticky Emergency Strip */}
      <div 
        id="emergency-ticker-strip" 
        className="bg-rose-600 text-white px-4 py-2 text-xs md:text-sm font-semibold tracking-wide flex items-center justify-center gap-2 relative z-50 shadow-md"
      >
        <Flame className="w-4 h-4 text-white animate-pulse shrink-0" />
        <span className="text-center">
          24/7 EMERGENCY TRAUMA & CARDIAC WARD ACTIVE: 
          <a href="tel:+13105550111" className="underline ml-1.5 hover:text-rose-100 transition-colors">Call +1 (310) 555-0111</a>
        </span>
      </div>

      {/* Main Luxury Header */}
      <header 
        id="main-app-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          hasScrolled 
            ? "bg-white/90 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm" 
            : "bg-white py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button 
            id="btn-brand-logo"
            onClick={() => handleNavigate("home")} 
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/10 group-hover:bg-teal-700 transition-all duration-300">
              <HeartPulse className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-sans font-black text-lg md:text-xl text-slate-950 tracking-tighter block">
                AURA CREST <span className="text-teal-600">PREMIUM</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase font-bold block -mt-1">
                Elite Hospital & Towers
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            <button 
              id="nav-link-home"
              onClick={() => handleNavigate("home")}
              className={`text-xs uppercase tracking-widest font-black transition-all duration-200 ${view === "home" ? "text-slate-950 underline underline-offset-4 decoration-2 decoration-teal-650" : "text-slate-500 hover:text-slate-900"}`}
            >
              Overview
            </button>
            <button 
              id="nav-link-specialties"
              onClick={() => {
                handleNavigate("home");
                setTimeout(() => {
                  document.getElementById("conditions-directory")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-xs uppercase tracking-widest font-black text-slate-500 hover:text-slate-900 transition-all"
            >
              Conditions Treated
            </button>
            <button 
              id="nav-link-team"
              onClick={() => {
                handleNavigate("home");
                setTimeout(() => {
                  document.getElementById("medical-board")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-xs uppercase tracking-widest font-black text-slate-500 hover:text-slate-900 transition-all"
            >
              Medical Board
            </button>
            <button 
              id="nav-link-contact"
              onClick={() => handleNavigate("contact")}
              className={`text-xs uppercase tracking-widest font-black transition-all duration-200 ${view === "contact" ? "text-slate-950 underline underline-offset-4 decoration-2 decoration-teal-650" : "text-slate-500 hover:text-slate-900"}`}
            >
              Contact & Map
            </button>
          </nav>

          {/* Header Call To Action */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Priority 24/7</p>
              <a 
                id="header-phone-link"
                href="tel:+13105550199" 
                className="text-sm font-sans font-extrabold text-teal-650 hover:text-teal-700 transition-colors flex items-center justify-end gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-teal-600 shrink-0" /> +1 (310) 555-0199
              </a>
            </div>
            <button
              id="btn-header-booking"
              onClick={() => handleDirectBook()}
              className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="p-2 text-slate-800 md:hidden hover:bg-slate-50 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b border-slate-100 shadow-xl fixed left-0 right-0 z-30 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              <button 
                id="mobile-link-home"
                onClick={() => handleNavigate("home")}
                className="w-full text-left font-sans font-semibold text-sm text-slate-800 py-2 border-b border-slate-50"
              >
                Overview
              </button>
              <button 
                id="mobile-link-conditions"
                onClick={() => {
                  handleNavigate("home");
                  setTimeout(() => {
                    document.getElementById("conditions-directory")?.scrollIntoView({ behavior: "smooth" });
                  }, 150);
                }}
                className="w-full text-left font-sans font-semibold text-sm text-slate-800 py-2 border-b border-slate-50"
              >
                Conditions Treated
              </button>
              <button 
                id="mobile-link-board"
                onClick={() => {
                  handleNavigate("home");
                  setTimeout(() => {
                    document.getElementById("medical-board")?.scrollIntoView({ behavior: "smooth" });
                  }, 150);
                }}
                className="w-full text-left font-sans font-semibold text-sm text-slate-800 py-2 border-b border-slate-50"
              >
                Medical Board
              </button>
              <button 
                id="mobile-link-contact"
                onClick={() => handleNavigate("contact")}
                className="w-full text-left font-sans font-semibold text-sm text-slate-800 py-2 border-b border-slate-50"
              >
                Contact & Map
              </button>
              <div className="pt-4 flex flex-col gap-3">
                <a 
                  id="mobile-call-link"
                  href="tel:+13105550199" 
                  className="w-full py-3 border border-slate-200 text-slate-800 rounded-xl font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-emerald-500" /> Call Coordinator
                </a>
                <button
                  id="btn-mobile-nav-book"
                  onClick={() => handleDirectBook()}
                  className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider text-center"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: HOMEPAGE */}
          {view === "home" && (
            <motion.div
              key="homepage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-20"
            >
              
              {/* HOMEPAGE SECTION 1: HERO CONTAINER (Bold Typography Design) */}
              <section id="hero-showcase" className="relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
                {/* Left content area (Bold Typography details) */}
                <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center space-y-8">
                  <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-fit border border-teal-100">
                    <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span> AuraCrest Elite Hospital & Towers
                  </div>
                  
                  <h1 className="text-4xl md:text-[5.5rem] font-sans font-black text-slate-900 leading-[0.92] tracking-tighter">
                    Precision Care.<br/>
                    <span className="text-teal-600">Absolute Trust.</span>
                  </h1>
                  
                  <p className="text-sm md:text-lg text-slate-500 leading-relaxed max-w-xl">
                    AuraCrest Elite Hospital brings world-leading clinical chiefs, sub-millimeter robotic-guided surgical systems, and bespoke inpatient healing suites to Beverly Hills. We restore your physical freedom with radical competence.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <button
                      id="btn-hero-primary-book"
                      onClick={() => handleDirectBook()}
                      className="bg-teal-600 text-white px-8 py-4 rounded-xl font-bold text-sm md:text-base shadow-xl shadow-teal-600/10 hover:bg-teal-700 transition-colors text-center"
                    >
                      Schedule Diagnostic Consultation
                    </button>
                    <a
                      id="btn-hero-secondary-call"
                      href="tel:+13105550199"
                      className="bg-white border-2 border-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold text-sm md:text-base hover:bg-slate-50 transition-colors text-center"
                    >
                      Call Coordinator
                    </a>
                  </div>
                </div>

                {/* Right side Image container with Glass Doctor Card */}
                <div className="lg:col-span-5 relative bg-slate-100 min-h-[350px] lg:min-h-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-slate-900/40 mix-blend-multiply z-10"></div>
                  <img 
                    src="/src/assets/images/hospital_lobby_1783342727519.jpg" 
                    alt="AuraCrest Clinical Luxury Lobby" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Doctor/Clinical Highlight Glass Card */}
                  <div className="absolute bottom-8 left-6 right-6 bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-white/50 shadow-2xl z-20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-teal-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md shrink-0">
                        A
                      </div>
                      <div>
                        <p className="text-teal-600 text-[10px] font-black uppercase tracking-widest mb-0.5">JCI ACCREDITED</p>
                        <h4 className="text-sm font-bold text-slate-900 leading-tight">Gold Seal Certified</h4>
                        <p className="text-xs text-slate-500">Uncompromising surgical safety rates</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* HOMEPAGE SECTION 2: TRUST / CREDENTIALS STRIP */}
              <section id="trust-strip" className="bg-slate-50 rounded-2xl border border-slate-150 p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-inner">
                <div className="space-y-1">
                  <div className="flex justify-center text-slate-900"><Award className="w-6 h-6 text-teal-600" /></div>
                  <h4 className="text-2xl font-black font-sans text-slate-900 tracking-tighter">JCI & NABH</h4>
                  <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold">Clinical Gold Standard</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-slate-900"><Users className="w-6 h-6 text-teal-600" /></div>
                  <h4 className="text-2xl font-black font-sans text-slate-900 tracking-tighter">45,000+</h4>
                  <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold">Successful Treatments</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-slate-900"><Activity className="w-6 h-6 text-teal-600" /></div>
                  <h4 className="text-2xl font-black font-sans text-slate-900 tracking-tighter">0.02%</h4>
                  <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold">Surgical Infection Rate</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-slate-900"><Star className="w-6 h-6 text-teal-600" /></div>
                  <h4 className="text-2xl font-black font-sans text-slate-900 tracking-tighter">99.4%</h4>
                  <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold">Patient Satisfaction Index</p>
                </div>
              </section>

              {/* HOMEPAGE SECTION 4: CONDITIONS WE TREAT (Searchable Disease-based Hub) */}
              <section id="conditions-directory" className="space-y-8 scroll-mt-24">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <span className="px-3 py-1 rounded-full bg-teal-600 text-white text-[10px] font-mono tracking-widest uppercase font-black border border-teal-500/25">
                    Interactive Disease Hub
                  </span>
                  <h2 className="text-3xl md:text-5xl font-sans font-black text-slate-900 tracking-tighter">
                    Conditions We Treat
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-lg mx-auto">
                    Search for your symptoms or diagnosis. Select a condition below to view in-depth symptoms, causes, clinical pathways, and specialized chiefs.
                  </p>

                  {/* High Conversion Search Bar */}
                  <div className="relative max-w-md mx-auto pt-2">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                    <input
                      id="disease-search-input"
                      type="text"
                      placeholder="e.g. Chest pain, kidney stone, back stiffness..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredDiseases.map((disease) => (
                    <button
                      key={disease.slug}
                      id={`card-disease-${disease.slug}`}
                      onClick={() => handleNavigate("seo-page", disease.slug)}
                      className="group bg-white p-6 rounded-2xl border border-slate-150 text-left transition-all duration-300 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-500/5 flex flex-col justify-between h-[180px] focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono font-bold text-teal-700 uppercase tracking-widest bg-teal-50 px-2 py-0.5 rounded-full">
                            {disease.slug.replace("-", " ")} Care
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                        <h3 className="font-sans font-extrabold text-slate-900 group-hover:text-teal-950 text-sm md:text-base leading-tight">
                          {disease.title.split("|")[0].trim()}
                        </h3>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                          {disease.metaDescription}
                        </p>
                      </div>

                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider group-hover:text-slate-900 transition-colors flex items-center gap-1">
                        Explore Treatment Protocol <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </button>
                  ))}
                  {filteredDiseases.length === 0 && (
                    <div className="col-span-full text-center py-12 text-slate-400 text-xs">
                      No matching conditions found. Please call our 24/7 dispatcher for general specialties.
                    </div>
                  )}
                </div>
              </section>

              {/* HOMEPAGE SECTION 3: DOCTOR BOARD (High Trust Portfolio) */}
              <section id="medical-board" className="space-y-10 scroll-mt-24">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <span className="px-3 py-1 rounded-full bg-teal-600 text-white text-[10px] font-mono tracking-widest uppercase font-black">
                    The Clinical Directorate
                  </span>
                  <h2 className="text-3xl md:text-5xl font-sans font-black text-slate-900 tracking-tighter">
                    Our Board-Certified Medical Chiefs
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                    Led by board-certified department chiefs trained in Ivy League fellowships, dedicated to sub-millimeter surgical accuracy.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {DOCTORS.map((doc) => (
                    <div 
                      key={doc.id}
                      id={`home-doc-card-${doc.id}`}
                      className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-sm flex flex-col group hover:shadow-md transition-all duration-300"
                    >
                      <div className="relative aspect-square overflow-hidden bg-slate-100">
                        <img 
                          src={doc.image} 
                          alt={doc.name} 
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {doc.availableToday && (
                          <span className="absolute bottom-4 left-4 bg-teal-600 text-white text-[9px] font-bold font-mono uppercase tracking-wider px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" /> Available Today
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1.5 text-center md:text-left">
                          <h3 className="font-sans font-extrabold text-slate-900 text-lg leading-tight">{doc.name}</h3>
                          <p className="text-xs text-slate-500 font-medium">{doc.title}</p>
                          <p className="text-[10px] font-mono uppercase tracking-widest text-teal-650 font-bold">{doc.specialization}</p>
                          <div className="flex items-center justify-center md:justify-start space-x-1 pt-1.5">
                            <span className="text-xs text-amber-500 font-bold">★ {doc.rating}</span>
                            <span className="text-[10px] text-slate-400">({doc.reviewsCount} verified reviews)</span>
                          </div>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-slate-100 text-xs">
                          <p className="text-slate-500 italic line-clamp-2">"{doc.bio}"</p>
                          <div className="space-y-1 text-slate-700">
                            <p className="font-semibold text-[10px] text-slate-400 uppercase tracking-widest">PREVIOUS TRAINING</p>
                            {doc.education.slice(0, 2).map((edu, i) => (
                              <p key={i} className="text-[11px] flex items-start gap-1.5">
                                <span className="text-teal-600 font-bold">✓</span> <span>{edu.split(",")[0]}</span>
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            id={`btn-home-doc-book-${doc.id}`}
                            onClick={() => handleDirectBook()}
                            className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-teal-600/10"
                          >
                            Schedule Consultation
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* HOMEPAGE SECTION 5: CLINICAL TESTIMONIALS (Video & Text validation) */}
              <section id="patient-validation" className="space-y-8 bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-150 shadow-inner">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <span className="px-3 py-1 rounded-full bg-teal-600 text-white text-[10px] font-mono tracking-widest uppercase font-black">
                    Clinical Testimonials
                  </span>
                  <h2 className="text-3xl md:text-5xl font-sans font-black text-slate-900 tracking-tighter">
                    Trusted by Active Families & Medical Professionals
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm space-y-4">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed italic">
                      "I had been dealing with debilitating sciatica for three years. Dr. Marcus Chen performed an endoscopic microdiscectomy here. The hospital's absolute cleanliness, and the fact that I was walking back home pain-free in 24 hours was miraculous. Unparalleled medical care in Beverly Hills."
                    </p>
                    <div className="flex items-center space-x-3 pt-2">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-xs">
                        AM
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">Alister Montgomery, Esq.</h4>
                        <p className="text-[10px] text-slate-400 font-bold">Lumbar Endoscopic Spine Patient</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm space-y-4">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed italic">
                      "AuraCrest's robotic partial knee joint replacement program is cutting-edge. As a practicing physiotherapist, I was astounded to watch their rapid rehabilitation protocol in action. I was walking with zero pain within three days. Outstanding work by Dr. Jenkins!"
                    </p>
                    <div className="flex items-center space-x-3 pt-2">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-xs">
                        LH
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">Laura Henderson, MPT</h4>
                        <p className="text-[10px] text-slate-400 font-bold">Robotic Knee Replacement Patient</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* CONVERSION ACCELERATOR: PRE-FOOTER INQUIRY BANNER */}
              <section id="conversion-banner" className="bg-slate-950 text-white rounded-3xl p-8 md:p-12 text-center relative overflow-hidden border border-slate-900 shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-indigo-950/20 via-teal-950/25 to-slate-950" />
                <div className="relative z-10 space-y-4 max-w-lg mx-auto">
                  <h3 className="text-2xl md:text-4xl font-sans font-black tracking-tighter leading-tight">Skip the Waitlists. Schedule Direct Consultation Today.</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Speak directly with an expert advisor to verify your insurance coverage, coordinate local transport, and confirm premium private recovery suites.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      id="btn-footer-primary-book"
                      onClick={() => handleDirectBook()}
                      className="py-3.5 px-6 rounded-xl bg-teal-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-teal-505 transition-all shadow-xl shadow-teal-650/10"
                    >
                      Verify Appointment Options
                    </button>
                    <a
                      id="btn-footer-secondary-call"
                      href="tel:+13105550199"
                      className="py-3.5 px-6 rounded-xl border border-white/20 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider transition-colors text-center"
                    >
                      Call Advisor
                    </a>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* VIEW 2: BOOKING SYSTEM WIZARD */}
          {view === "booking" && (
            <motion.div
              key="booking-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-6">
                <button
                  id="btn-booking-back-home"
                  onClick={() => handleNavigate("home")}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 hover:text-slate-800 transition-colors"
                >
                  ← Return to Overview
                </button>
              </div>
              <BookingSystem 
                initialProblemSlug={currentDiseaseSlug || undefined} 
                onClose={() => handleNavigate("home")} 
              />
            </motion.div>
          )}

          {/* VIEW 3: CONTACT PAGE & MAP */}
          {view === "contact" && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ContactPage onBookClick={handleDirectBook} />
            </motion.div>
          )}

          {/* VIEW 4: DISEASE SPECIFIC SEO LANDING PAGE */}
          {view === "seo-page" && SEO_PAGES[currentDiseaseSlug] && (
            <motion.div
              key="seo-disease-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SEOLandingPage 
                pageData={SEO_PAGES[currentDiseaseSlug]} 
                onBookClick={handleDirectBook} 
                onBackClick={() => handleNavigate("home")} 
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Flagship Luxury Footer */}
      <footer id="global-luxury-footer" className="bg-slate-950 text-slate-500 text-xs py-12 border-t border-slate-900 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <HeartPulse className="w-4.5 h-4.5 text-teal-400" />
              </div>
              <div>
                <span className="font-black text-base tracking-tighter block">AURA CREST</span>
                <span className="text-[8px] font-mono tracking-widest text-slate-450 uppercase font-black block -mt-1">ELITE SPECIALIST DIVISION</span>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed">
              Serving premium families with radical medical competence and absolute confidentiality. Designed for optimal patient outcomes.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">The Center</h4>
            <div className="flex flex-col space-y-2 text-[11px]">
              <button id="foot-link-home" onClick={() => handleNavigate("home")} className="text-left hover:text-white transition-colors">Overview</button>
              <button id="foot-link-contact" onClick={() => handleNavigate("contact")} className="text-left hover:text-white transition-colors">Contact & Map</button>
              <button id="foot-link-book" onClick={() => handleDirectBook()} className="text-left hover:text-white transition-colors">Schedule Consultation</button>
              <a href="tel:+13105550199" className="hover:text-white transition-colors">24/7 Priority Desk</a>
            </div>
          </div>

          {/* Medical Specialities Footer Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">Specialties Care</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px]">
              <button id="foot-sp-chest" onClick={() => handleNavigate("seo-page", "chest-pain")} className="text-left hover:text-white transition-colors">Chest Pain</button>
              <button id="foot-sp-back" onClick={() => handleNavigate("seo-page", "back-pain")} className="text-left hover:text-white transition-colors">Back Pain</button>
              <button id="foot-sp-stone" onClick={() => handleNavigate("seo-page", "kidney-stone")} className="text-left hover:text-white transition-colors">Kidney Stone</button>
              <button id="foot-sp-migraine" onClick={() => handleNavigate("seo-page", "migraine")} className="text-left hover:text-white transition-colors">Migraine</button>
              <button id="foot-sp-joint" onClick={() => handleNavigate("seo-page", "knee-osteoarthritis")} className="text-left hover:text-white transition-colors">Knee Replacement</button>
              <button id="foot-sp-cataract" onClick={() => handleNavigate("seo-page", "cataract")} className="text-left hover:text-white transition-colors">Cataract Laser</button>
            </div>
          </div>

          {/* Compliance & Location */}
          <div className="space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">Clinical Standards</h4>
            <div className="space-y-2 text-[11px] leading-relaxed">
              <p>JCI Gold Seal Accreditation #748102</p>
              <p>NABH Super Specialty Certification #98432</p>
              <p className="text-[10px] text-slate-600">© 2026 AuraCrest Elite Hospital & Specialist Towers. Beverly Hills, CA. All rights reserved.</p>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating desktop WhatsApp support button */}
      <a
        id="floating-whatsapp-support"
        href={`https://wa.me/13105550199?text=${encodeURIComponent("Hello AuraCrest Elite Hospital, I am browsing your desktop portal and would like to verify premium private suite availability.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all hidden md:flex hover:shadow-emerald-600/20 hover:shadow-xl"
        title="Speak with Care Advisor"
      >
        <MessageSquare className="w-7 h-7 fill-white text-white" />
      </a>

      {/* Mobile Sticky bottom navigation dock bar */}
      <StickyBottomBar onBookClick={() => handleDirectBook()} />

    </div>
  );
}
