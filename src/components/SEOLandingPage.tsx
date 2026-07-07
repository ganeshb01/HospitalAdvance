import { useState, useEffect } from "react";
import { 
  Heart, ShieldCheck, HelpCircle, ArrowLeft, ChevronDown, 
  ChevronUp, AlertTriangle, BadgeAlert, Calendar, Check, Stethoscope 
} from "lucide-react";
import { SEOPageData } from "../data/seoPages";
import { DOCTORS } from "../data/doctors";

interface SEOLandingPageProps {
  pageData: SEOPageData;
  onBookClick: (diseaseSlug: string) => void;
  onBackClick: () => void;
}

export default function SEOLandingPage({ pageData, onBookClick, onBackClick }: SEOLandingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Dynamically inject schema markup on mount, clean up on unmount
  useEffect(() => {
    const scriptId = `seo-schema-${pageData.slug}`;
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.innerHTML = JSON.stringify(pageData.schemaMarkup);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToRemove = document.getElementById(scriptId);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [pageData]);

  // Find the recommended doctor details
  const recommendedDoctor = DOCTORS.find(d => d.id === pageData.recommendedDoctorId);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  return (
    <div id={`seo-page-${pageData.slug}`} className="space-y-12 max-w-4xl mx-auto">
      {/* Back button */}
      <div>
        <button
          id="btn-seo-back"
          onClick={onBackClick}
          className="flex items-center gap-1.5 text-xs font-mono font-medium text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Specialties
        </button>
      </div>

      {/* SEO Hero Header (H1 Optimized) */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 opacity-90" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 space-y-6 max-w-2xl">
          <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-[10px] font-mono tracking-widest uppercase font-semibold border border-teal-400/20">
            Specialized Care Division
          </span>
          <h1 className="text-3xl md:text-5xl font-sans font-black tracking-tighter leading-tight">
            {pageData.h1}
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            {pageData.intro}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              id="btn-seo-hero-book"
              onClick={() => onBookClick(pageData.slug)}
              className="py-3.5 px-6 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold uppercase tracking-wider transition-all text-center shadow-lg shadow-teal-600/10"
            >
              Request Priority Consultation
            </button>
            <a
              id="btn-seo-hero-call"
              href="tel:+13105550199"
              className="py-3.5 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all text-center border border-white/10"
            >
              Speak With Clinical Coordinator
            </a>
          </div>
        </div>
      </div>

      {/* Symptoms & Causes Grid (H2 Optimized) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Symptoms Section */}
        <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 space-y-4 shadow-sm">
          <h2 className="text-xl font-sans font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BadgeAlert className="w-5 h-5 text-slate-850" /> Understanding the Symptoms
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Clinical signs and indicators of this condition vary but typically manifest in these primary patterns:
          </p>
          <ul className="space-y-3 pt-2">
            {pageData.symptoms.map((symptom, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                <span className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-2 shrink-0" />
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Causes Section */}
        <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 space-y-4 shadow-sm">
          <h2 className="text-xl font-sans font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-teal-600" /> Primary Underlying Causes
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Medical evaluation identifies these as the primary anatomical and physiological causes of this condition:
          </p>
          <ul className="space-y-3 pt-2">
            {pageData.causes.map((cause, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 shrink-0" />
                <span>{cause}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Warning Box: When to see a doctor */}
      <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 md:p-8 flex items-start gap-4">
        <div className="p-2 bg-rose-100 text-rose-800 rounded-xl shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-sans font-bold text-rose-950 text-sm md:text-base">Critical Guidance: When to Seek Immediate Care</h3>
          <p className="text-xs text-rose-800 leading-relaxed">
            {pageData.whenToSeeDoctor}
          </p>
        </div>
      </div>

      {/* Advanced Treatment Options (H2 Optimized) */}
      <div className="space-y-6">
        <div className="text-center md:text-left space-y-1.5">
          <h2 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">
            Elite Medical & Surgical Treatments
          </h2>
          <p className="text-xs text-slate-500">
            At AuraCrest, we provide access to state-of-the-art diagnostic testing and revolutionary therapeutics:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pageData.treatments.map((treatment, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 space-y-2 hover:border-slate-200 transition-colors">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold block">THERAPEUTIC METHOD 0{i + 1}</span>
              <h3 className="font-sans font-semibold text-slate-900 text-sm md:text-base">{treatment.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{treatment.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Doctor Component */}
      {recommendedDoctor && (
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-3 flex justify-center">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-slate-200 shadow-sm">
              <img 
                src={recommendedDoctor.image} 
                alt={recommendedDoctor.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {recommendedDoctor.availableToday && (
                <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-teal-500 border-2 border-white rounded-full" title="Available Today" />
              )}
            </div>
          </div>

          <div className="md:col-span-6 space-y-3 text-center md:text-left">
            <div>
              <span className="text-[9px] font-mono font-bold tracking-widest text-teal-700 uppercase bg-teal-50 px-2 py-1 rounded-full">
                Division Recommendation
              </span>
              <h3 className="text-lg font-sans font-bold text-slate-900 mt-1">{recommendedDoctor.name}</h3>
              <p className="text-xs font-medium text-slate-500">{recommendedDoctor.title}</p>
            </div>
            <p className="text-xs text-slate-600 italic">
              "{recommendedDoctor.bio}"
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-1.5 text-[10px] font-mono text-slate-500">
              <span className="bg-white px-2 py-0.5 rounded border border-slate-100">Board Board certified</span>
              <span className="bg-white px-2 py-0.5 rounded border border-slate-100">Rating: ★ {recommendedDoctor.rating}</span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <button
              id={`btn-seo-doc-book-${recommendedDoctor.id}`}
              onClick={() => onBookClick(pageData.slug)}
              className="w-full py-2.5 rounded-lg bg-teal-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-teal-700 transition-colors shadow-sm"
            >
              Book Dr. {recommendedDoctor.name.split(" ")[1].replace(",", "")}
            </button>
            <a
              id={`btn-seo-doc-call-${recommendedDoctor.id}`}
              href="tel:+13105550199"
              className="w-full py-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold uppercase tracking-wider text-center hover:bg-slate-50 transition-colors block"
            >
              Call Specialist
            </a>
          </div>
        </div>
      )}

      {/* Why Choose AuraCrest (H2 Optimized) */}
      <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 space-y-4 shadow-sm">
        <h2 className="text-xl font-sans font-black text-slate-900 tracking-tight text-center">
          Why Choose AuraCrest Elite Hospital
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {pageData.whyChooseUs.map((reason, i) => (
            <div key={i} className="space-y-2 flex flex-col items-center text-center">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0 shadow-sm shadow-teal-100">
                <Check className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-700 leading-relaxed px-2 font-medium">{reason}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQS Section (H2 Optimized - 5 Questions) */}
      <div className="space-y-6">
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">
            Answers to common clinical queries regarding symptoms, diagnostics, and recovery timelines:
          </p>
        </div>

        <div className="space-y-2.5 max-w-3xl mx-auto">
          {pageData.faqs.map((faq, i) => {
            const isOpen = openFaqIndex === i;
            return (
              <div key={i} className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                <button
                  id={`btn-faq-toggle-${i}`}
                  onClick={() => toggleFaq(i)}
                  className="w-full p-4 text-left flex items-center justify-between text-slate-800 hover:bg-slate-50 transition-colors focus:outline-none"
                >
                  <span className="font-sans font-semibold text-xs md:text-sm flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-slate-400" /> {faq.question}
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>
                
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs md:text-sm text-slate-600 border-t border-dashed border-slate-100 leading-relaxed bg-slate-50/30">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Strong Final CTA (H2/H3 Optimized) */}
      <div className="bg-slate-50 rounded-2xl p-6 md:p-8 text-center border border-slate-100 space-y-4">
        <h3 className="text-lg font-sans font-black text-slate-900 tracking-tight">
          Ready to Schedule Your Treatment in Beverly Hills, CA?
        </h3>
        <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
          Skip the long waitlists. Our medical board chiefs are available for same-week consultation and high-precision laser diagnostic checks.
        </p>
        <div className="pt-2">
          <button
            id="btn-seo-final-book"
            onClick={() => onBookClick(pageData.slug)}
            className="py-3.5 px-8 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xl shadow-teal-600/20"
          >
            Schedule Appointment with recommended specialist
          </button>
        </div>
      </div>
    </div>
  );
}
