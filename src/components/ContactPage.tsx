import React, { useState } from "react";
import { 
  APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef 
} from "@vis.gl/react-google-maps";
import { 
  MapPin, Phone, Mail, Clock, ExternalLink, Calendar, 
  Award, Heart, Star, Sparkles, MessageSquare, BadgeCheck 
} from "lucide-react";

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  "";

const hasValidKey = Boolean(API_KEY) && API_KEY !== "YOUR_API_KEY";

// Exact coordinates for Beverly Hills prestige location (near Golden Triangle)
const CLINIC_COORDINATES = { lat: 34.0689, lng: -118.4014 };

interface ContactPageProps {
  onBookClick: (diseaseSlug?: string) => void;
}

export default function ContactPage({ onBookClick }: ContactPageProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [ratingInput, setRatingInput] = useState(5);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [submittedReviews, setSubmittedReviews] = useState<any[]>([
    {
      name: "Victoria Montgomery",
      date: "Today",
      rating: 5,
      comment: "AuraCrest completely redefined my expectations for medical care. The cardiologists were incredibly precise, and the private recovery suites felt like a 5-star wellness retreat. Best laser treatment center.",
      verified: true
    },
    {
      name: "Dr. Richard Gable",
      date: "2 days ago",
      rating: 5,
      comment: "As a practicing physician myself, I sent my father here for robotic knee replacement. Dr. Jenkins' biomechanical precision is elite. He walked with ease on day one.",
      verified: true
    }
  ]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName && reviewText) {
      setSubmittedReviews(prev => [
        {
          name: reviewName,
          date: "Just now",
          rating: ratingInput,
          comment: reviewText,
          verified: false
        },
        ...prev
      ]);
      setReviewName("");
      setReviewText("");
    }
  };

  return (
    <div id="contact-page-container" className="space-y-12">
      {/* Intro Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="px-3 py-1 rounded-full bg-slate-900 text-slate-100 text-[10px] font-mono tracking-widest uppercase font-semibold">
          Beverly Hills Flagship
        </span>
        <h2 className="text-3xl md:text-4xl font-sans font-bold text-slate-900 tracking-tight">
          Connect With Our Clinical Board
        </h2>
        <p className="text-sm md:text-base text-slate-500 leading-relaxed">
          Experience bespoke, high-conversion care. Visit our modern medical tower in Beverly Hills, or speak with an executive coordinator.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Core Info Panel & GBP Specs (Column Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-sm">
            <h3 className="text-lg font-sans font-semibold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-slate-700" /> Center Coordinates
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-slate-500 mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Flagship Medical Tower</p>
                  <p className="text-sm font-medium text-slate-800 mt-0.5">
                    AuraCrest Elite Hospital & Specialist Towers<br />
                    9420 Wilshire Blvd, Beverly Hills, CA 90212
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <Phone className="w-5 h-5 text-slate-500 mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Priority Inquiries</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    <a href="tel:+13105550199" className="hover:underline">+1 (310) 555-0199</a>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Emergency line available 24/7/365</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <Mail className="w-5 h-5 text-slate-500 mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Secured Electronic Mail</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    <a href="mailto:concierge@auracrestmedical.com" className="hover:underline">concierge@auracrestmedical.com</a>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Fully HIPAA and HITECH compliant gateway</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <Clock className="w-5 h-5 text-slate-500 mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Admissions & Diagnostics</p>
                  <p className="text-sm font-medium text-slate-800 mt-0.5">
                    Outpatient Clinic: Mon - Sat (8:00 AM - 6:00 PM)<br />
                    Emergency Ward: Open 24 Hours / 7 Days
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                id="btn-contact-book"
                onClick={() => onBookClick()}
                className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-emerald-400" /> Book Direct Appointment
              </button>
            </div>
          </div>

          {/* Google Business Profile Showcase Box */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 space-y-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <BadgeCheck className="w-4 h-4 text-emerald-600" /> Google Business Profile Setup
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              We maintain full clinical validation under the category <strong className="font-semibold text-slate-700">Specialist Hospital & Surgical Clinic</strong>. This provides immediate map directions, localized clinical listings, and organic review synchronization.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-600">
              <div className="bg-white p-2 rounded-lg border border-slate-100">
                <span className="block text-slate-400">CATEGORY</span>
                <span className="font-semibold text-slate-800">Hospital / Clinic</span>
              </div>
              <div className="bg-white p-2 rounded-lg border border-slate-100">
                <span className="block text-slate-400">VERIFICATION</span>
                <span className="font-semibold text-emerald-600">✓ Verified 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* MAP PANEL (Column Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> Map Navigation Tower
                </h3>
                <p className="text-[10px] text-slate-400">Interactive Google Maps platform</p>
              </div>
              <a 
                id="btn-google-maps-ext"
                href="https://maps.google.com/?q=9420+Wilshire+Blvd,+Beverly+Hills,+CA+90212" 
                target="_blank" 
                rel="noreferrer" 
                className="text-[11px] font-mono font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1"
              >
                Directions <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div style={{ width: "100%", height: "400px" }} className="relative bg-slate-100">
              {hasValidKey ? (
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={CLINIC_COORDINATES}
                    defaultZoom={15}
                    mapId="AURA_CREST_MAP"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: "100%", height: "400px" }}
                  >
                    <AdvancedMarker ref={markerRef} position={CLINIC_COORDINATES} onClick={() => setInfoOpen(true)}>
                      <Pin background="#0f172a" glyphColor="#10b981" borderColor="#1e293b" />
                    </AdvancedMarker>

                    {infoOpen && (
                      <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
                        <div className="p-1 space-y-1 max-w-[200px]">
                          <strong className="text-slate-900 text-xs font-sans block">AuraCrest Elite Hospital</strong>
                          <span className="text-[10px] text-slate-500 block leading-tight">9420 Wilshire Blvd, Beverly Hills, CA 90212</span>
                          <span className="text-[9px] text-emerald-600 font-medium block">★ 4.9 Premium Care Tower</span>
                        </div>
                      </InfoWindow>
                    )}
                  </Map>
                </APIProvider>
              ) : (
                /* Dynamic instructions if key is not yet set in AI Studio Secrets */
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-50">
                  <div className="max-w-md space-y-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                      <Sparkles className="w-6 h-6 text-slate-500" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-slate-900">Interactive Map Preview</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        To activate the real Google Map, enter your Maps API key in the AI Studio Secrets panel.
                      </p>
                    </div>

                    <div className="text-[11px] text-slate-600 bg-white border border-slate-200 rounded-xl p-4 text-left space-y-2">
                      <p className="font-semibold text-slate-800">To add your API Key:</p>
                      <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                        <li>
                          <a 
                            href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                            target="_blank" 
                            rel="noopener"
                            className="text-emerald-600 hover:underline font-semibold"
                          >
                            Get an API key from Google Cloud Console
                          </a>
                        </li>
                        <li>Open the <strong className="font-semibold text-slate-800">Settings menu</strong> (⚙️ gear icon, top-right corner)</li>
                        <li>Go to <strong className="font-semibold text-slate-800">Secrets</strong> and add <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800">GOOGLE_MAPS_PLATFORM_KEY</code></li>
                        <li>Paste your key and press Enter. The app updates instantly.</li>
                      </ol>
                    </div>

                    <p className="text-[10px] text-slate-400 italic">
                      Currently displaying simulated location: 9420 Wilshire Blvd, Beverly Hills, CA (34.0689° N, 118.4014° W).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Review Submission & Verification Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-xl font-sans font-bold text-slate-900 flex items-center gap-1.5">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" /> Patient Feedback & Reviews
            </h4>
            <p className="text-xs text-slate-500">
              Reviews are verified under strict Google Business guidelines. We value absolute medical honesty.
            </p>
          </div>

          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-2">
            {submittedReviews.map((review, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <span className="font-bold text-slate-800">{review.name}</span>
                    {review.verified && (
                      <span className="text-[9px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold flex items-center gap-0.5">
                        <Heart className="w-2 h-2 fill-emerald-600 text-emerald-600" /> Verified Patient
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400 text-[10px]">{review.date}</span>
                </div>
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: review.rating }).map((_, r) => (
                    <Star key={r} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Review Form */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
          <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-slate-700" /> Submit Your Clinical Experience
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Did our neurosurgeons, cardiologists, or nursing board exceed your expectations? Please leave an anonymous or verified clinical review.
          </p>

          <form onSubmit={handleReviewSubmit} className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="review-name" className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Your Name / Title</label>
              <input
                id="review-name"
                type="text"
                required
                placeholder="e.g. Admiral Sterling Archer"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">Clinical Rating</label>
              <div className="flex items-center space-x-1.5 py-1">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    id={`btn-star-${stars}`}
                    type="button"
                    onClick={() => setRatingInput(stars)}
                    className="focus:outline-none"
                  >
                    <Star 
                      className={`w-6 h-6 transition-colors ${
                        ratingInput >= stars ? "text-amber-400 fill-amber-400" : "text-slate-200"
                      }`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="review-text" className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Review / Feedback</label>
              <textarea
                id="review-text"
                rows={3}
                required
                placeholder="Share details about your medical diagnostics, surgery, recovery speed, or general clinical feedback."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-slate-800 resize-none"
              />
            </div>

            <button
              id="btn-submit-review"
              type="submit"
              className="w-full py-2.5 bg-slate-900 text-white font-semibold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors"
            >
              Submit Verified Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
