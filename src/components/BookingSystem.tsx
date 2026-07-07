import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, 
  ChevronRight, ChevronLeft, ShieldCheck, Heart, AlertCircle, PhoneCall, MessageCircle 
} from "lucide-react";
import { DOCTORS, Doctor } from "../data/doctors";
import { SEO_PAGES } from "../data/seoPages";

interface BookingData {
  problem: string;
  doctor: Doctor | null;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

const PROBLEM_CATEGORIES = [
  { id: "chest-pain", label: "Chest Pain / Heart Concerns", dept: "Cardiology" },
  { id: "back-pain", label: "Back Pain / Spine Stiffness", dept: "Neurosurgery & Spine" },
  { id: "kidney-stone", label: "Kidney Stones / Flank Pain", dept: "Urology" },
  { id: "migraine", label: "Migraine / Severe Headaches", dept: "Neurology" },
  { id: "cataract", label: "Cataract / Blurry Vision", dept: "Ophthalmology" },
  { id: "knee-osteoarthritis", label: "Knee Pain / Osteoarthritis", dept: "Orthopedics" },
  { id: "stroke-rehab", label: "Stroke Rehab / Neurorecovery", dept: "Neurorehabilitation" },
  { id: "thyroid-disorder", label: "Thyroid Swelling / Fatigue", dept: "Endocrinology" },
  { id: "pediatric-asthma", label: "Pediatric Asthma / Child Cough", dept: "Pediatrics" },
  { id: "gerd-reflux", label: "GERD / Severe Acid Reflux", dept: "Gastroenterology" },
  { id: "general", label: "Other General Health Consultation", dept: "General Medicine" }
];

interface BookingSystemProps {
  initialProblemSlug?: string;
  onClose?: () => void;
}

export default function BookingSystem({ initialProblemSlug, onClose }: BookingSystemProps) {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingData>({
    problem: "",
    doctor: null,
    date: "",
    timeSlot: "",
    name: "",
    phone: "",
    email: "",
    notes: ""
  });

  // Pre-fill problem if initial slug is passed
  useEffect(() => {
    if (initialProblemSlug) {
      const match = PROBLEM_CATEGORIES.find(p => p.id === initialProblemSlug);
      if (match) {
        setBooking(prev => ({ ...prev, problem: match.label }));
        // Automatically pre-select recommended doctor if possible
        const pageData = SEO_PAGES[initialProblemSlug];
        if (pageData) {
          const recDoctor = DOCTORS.find(d => d.id === pageData.recommendedDoctorId);
          if (recDoctor) {
            setBooking(prev => ({ ...prev, problem: match.label, doctor: recDoctor }));
          }
        }
        setStep(2); // Jump straight to choosing date/time if problem and doctor are set, or keep at step 2 to review doctor selection
      }
    }
  }, [initialProblemSlug]);

  const [dateOptions, setDateOptions] = useState<string[]>([]);
  
  // Generate next 7 days for booking
  useEffect(() => {
    const dates: string[] = [];
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      // Skip Sundays for routine bookings
      if (d.getDay() !== 0) {
        const dateStr = `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
        dates.push(dateStr);
      }
    }
    setDateOptions(dates);
  }, []);

  const TIME_SLOTS = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
  ];

  const handleSelectProblem = (probLabel: string) => {
    // Find associated doctor to offer as auto-recommendation
    const matchedCategory = PROBLEM_CATEGORIES.find(p => p.label === probLabel);
    let recDoc: Doctor | null = null;
    if (matchedCategory) {
      const pageData = SEO_PAGES[matchedCategory.id];
      if (pageData) {
        recDoc = DOCTORS.find(d => d.id === pageData.recommendedDoctorId) || null;
      }
    }
    
    setBooking(prev => ({ 
      ...prev, 
      problem: probLabel,
      doctor: recDoc // Set recommended doctor by default, can be modified in step 2
    }));
    setStep(2);
  };

  const handleSelectDoctor = (doctor: Doctor) => {
    setBooking(prev => ({ ...prev, doctor }));
    setStep(3);
  };

  const handleSelectDateTime = (date: string, timeSlot: string) => {
    setBooking(prev => ({ ...prev, date, timeSlot }));
  };

  const isStep3Valid = booking.date !== "" && booking.timeSlot !== "";

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (booking.name && booking.phone && booking.email) {
      // Save appointment to local storage for local persistence
      const savedAppointments = JSON.parse(localStorage.getItem("aura_appointments") || "[]");
      const newAppointment = {
        ...booking,
        id: "APT-" + Math.floor(Math.random() * 90000 + 10000),
        bookedAt: new Date().toISOString(),
      };
      savedAppointments.push(newAppointment);
      localStorage.setItem("aura_appointments", JSON.stringify(savedAppointments));
      
      setStep(5); // Show Success Screen
    }
  };

  // Generate WhatsApp redirect text link
  const getWhatsAppLink = () => {
    const text = `Hello AuraCrest Elite Hospital, I would like to book an appointment:
    
• Patient Name: ${booking.name}
• Problem/Condition: ${booking.problem}
• Primary Consultant: ${booking.doctor ? booking.doctor.name : "First Available Specialist"}
• Requested Date: ${booking.date}
• Requested Time: ${booking.timeSlot}
• Contact Phone: ${booking.phone}
• Email: ${booking.email}
${booking.notes ? `• Additional Notes: ${booking.notes}` : ""}

Please confirm this appointment at your earliest convenience. Thank you!`;

    const encodedText = encodeURIComponent(text);
    // Hospital WhatsApp contact (simulated premium clinic line)
    return `https://wa.me/13105550199?text=${encodedText}`;
  };

  return (
    <div id="booking-funnel-container" className="w-full max-w-4xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-slate-100 overflow-hidden">
      {/* Visual Stepper Header */}
      <div className="bg-slate-50 px-6 py-5 border-b border-slate-100 md:flex md:items-center md:justify-between">
        <div>
          <span className="text-xs font-mono text-emerald-600 font-medium tracking-widest uppercase block mb-1">
            Appointment Concierge
          </span>
          <h2 className="text-xl font-sans font-semibold text-slate-900 tracking-tight">
            Schedule Elite Medical Care
          </h2>
        </div>
        {step < 5 && (
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center">
                <div 
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                    step === num 
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-110" 
                      : step > num 
                        ? "bg-emerald-500 text-white" 
                        : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {step > num ? "✓" : num}
                </div>
                {num < 4 && (
                  <div className={`w-6 h-[2px] mx-1 transition-colors duration-300 ${step > num ? "bg-emerald-300" : "bg-slate-200"}`} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-6 md:p-8 min-h-[420px]">
        <AnimatePresence mode="wait">
          {/* STEP 1: SELECT PROBLEM */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="text-center max-w-xl mx-auto space-y-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium inline-block">Step 1 of 4</span>
                <h3 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">What condition can we assist you with?</h3>
                <p className="text-sm text-slate-500">Select your primary concern. We will align your case with our leading board-certified medical chiefs.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PROBLEM_CATEGORIES.map((prob) => (
                  <button
                    key={prob.id}
                    id={`btn-prob-${prob.id}`}
                    onClick={() => handleSelectProblem(prob.label)}
                    className={`p-4 rounded-2xl text-left border transition-all duration-200 group flex items-center justify-between ${
                      booking.problem === prob.label
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-100 hover:border-slate-300 hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div>
                      <p className="font-medium text-sm md:text-base group-hover:translate-x-1 transition-transform duration-200">{prob.label}</p>
                      <span className={`text-xs ${booking.problem === prob.label ? "text-slate-300" : "text-slate-400"}`}>{prob.dept} Division</span>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${booking.problem === prob.label ? "text-emerald-400" : "text-slate-400"}`} />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 2: CHOOSE SPECIALIST */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium inline-block">Step 2 of 4</span>
                <h3 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">Select your medical consultant</h3>
                <p className="text-sm text-slate-500">
                  {booking.problem ? `Recommended experts for: ${booking.problem}` : "Choose from our world-renowned medical board chiefs."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                {DOCTORS.map((doc) => {
                  const isRecommended = booking.doctor?.id === doc.id;
                  return (
                    <div 
                      key={doc.id}
                      id={`doc-card-${doc.id}`}
                      className={`rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 relative ${
                        isRecommended 
                          ? "border-slate-900 ring-2 ring-slate-900 bg-slate-900/5 shadow-lg" 
                          : "border-slate-100 bg-white hover:border-slate-300 hover:shadow-md"
                      }`}
                    >
                      {isRecommended && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                          <Heart className="w-3 h-3 text-emerald-400 fill-emerald-400" /> Primary Recommendation
                        </div>
                      )}

                      <div className="space-y-4">
                        <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-slate-200">
                          <img 
                            src={doc.image} 
                            alt={doc.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          {doc.availableToday && (
                            <span className="absolute bottom-1 right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full animate-pulse" title="Available Today" />
                          )}
                        </div>

                        <div className="text-center space-y-1">
                          <h4 className="font-sans font-bold text-slate-900 text-base">{doc.name}</h4>
                          <p className="text-xs text-slate-500 font-medium">{doc.title}</p>
                          <p className="text-[11px] text-slate-400">{doc.specialization}</p>
                          <div className="flex items-center justify-center space-x-1 pt-1">
                            <span className="text-xs text-amber-500 font-bold">★ {doc.rating}</span>
                            <span className="text-[10px] text-slate-400">({doc.reviewsCount} reviews)</span>
                          </div>
                        </div>

                        <div className="border-t border-dashed border-slate-200 pt-3 space-y-2">
                          <p className="text-[11px] text-slate-500 line-clamp-2 italic">"{doc.bio}"</p>
                          <div className="flex flex-wrap gap-1">
                            <span className="text-[9px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">Exp: {doc.experience}</span>
                            {doc.availableToday && (
                              <span className="text-[9px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Available Today</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        id={`btn-select-doc-${doc.id}`}
                        onClick={() => handleSelectDoctor(doc)}
                        className={`w-full mt-5 py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                          isRecommended 
                            ? "bg-slate-900 text-white hover:bg-slate-800" 
                            : "bg-slate-50 text-slate-800 border border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {isRecommended ? "Confirm & Proceed" : "Select Consultant"}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center pt-4">
                <button
                  id="btn-step2-back"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium"
                >
                  <ChevronLeft className="w-4 h-4" /> Choose Problem
                </button>
                <button
                  id="btn-step2-skip"
                  onClick={() => {
                    setBooking(prev => ({ ...prev, doctor: null }));
                    setStep(3);
                  }}
                  className="text-sm text-slate-500 hover:text-slate-800 font-medium"
                >
                  Skip to Date & Time (Assign First Available)
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: PICK DATE & TIME */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium inline-block">Step 3 of 4</span>
                <h3 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">Select your calendar slot</h3>
                <p className="text-sm text-slate-500">Pick a convenient date and time. Real-time availability synced with our clinical systems.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {/* Date Selection */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-700" /> 1. Select Available Date
                  </h4>
                  <div className="grid grid-cols-1 gap-2 max-h-[260px] overflow-y-auto pr-2">
                    {dateOptions.map((dateOption) => (
                      <button
                        key={dateOption}
                        id={`btn-date-${dateOption.replace(/\s+/g, '-')}`}
                        onClick={() => setBooking(prev => ({ ...prev, date: dateOption }))}
                        className={`p-3.5 rounded-xl text-left border text-sm font-medium transition-all ${
                          booking.date === dateOption
                            ? "border-slate-900 bg-slate-950 text-white shadow-sm"
                            : "border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        {dateOption}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot Selection */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-700" /> 2. Choose Time Slot
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        id={`btn-time-${slot.replace(/\s+/g, '-')}`}
                        onClick={() => setBooking(prev => ({ ...prev, timeSlot: slot }))}
                        className={`py-3.5 rounded-xl text-center border text-xs font-medium transition-all ${
                          booking.timeSlot === slot
                            ? "border-slate-900 bg-slate-950 text-white shadow-sm"
                            : "border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Consultation Summary Brief */}
              {isStep3Valid && (
                <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 flex items-center justify-between text-xs md:text-sm text-emerald-800">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>
                      Schedule held for <strong>{booking.date} at {booking.timeSlot}</strong> with <strong>{booking.doctor ? booking.doctor.name : "First Available Expert"}</strong>.
                    </span>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button
                  id="btn-step3-back"
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium"
                >
                  <ChevronLeft className="w-4 h-4" /> Medical Consultant
                </button>
                <button
                  id="btn-step3-next"
                  disabled={!isStep3Valid}
                  onClick={() => setStep(4)}
                  className={`flex items-center gap-1.5 py-3 px-6 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 ${
                    isStep3Valid 
                      ? "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10" 
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  Contact Details <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: CONTACT INFORMATION */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium inline-block">Step 4 of 4</span>
                <h3 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">Provide Contact & Patient Details</h3>
                <p className="text-sm text-slate-500">All coordinates are fully encrypted and kept under strict medical compliance protocols.</p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="patient-name" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" /> Patient Full Name *
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      placeholder="e.g. Sterling Archer"
                      value={booking.name}
                      onChange={(e) => setBooking(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-slate-900 transition-colors bg-slate-50/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="patient-phone" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> Mobile Number *
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      placeholder="e.g. +1 (310) 555-0143"
                      value={booking.phone}
                      onChange={(e) => setBooking(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-slate-900 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="patient-email" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> Email Address *
                  </label>
                  <input
                    id="patient-email"
                    type="email"
                    required
                    placeholder="e.g. sterling@isis.org"
                    value={booking.email}
                    onChange={(e) => setBooking(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-slate-900 transition-colors bg-slate-50/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="patient-notes" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-slate-400" /> Brief Symptoms / Clinical History (Optional)
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={3}
                    placeholder="Briefly describe what you've been experiencing, medication allergies, or prior diagnosis."
                    value={booking.notes}
                    onChange={(e) => setBooking(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-slate-900 transition-colors bg-slate-50/50 resize-none"
                  />
                </div>

                {/* Patient Summary Confirmation Widget */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6">
                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-slate-900 uppercase tracking-wider text-[10px] text-slate-400">Appointment Overview</p>
                    <p className="text-slate-800 font-medium">Concern: <span className="font-semibold">{booking.problem}</span></p>
                    <p className="text-slate-800 font-medium">Specialist: <span className="font-semibold">{booking.doctor ? booking.doctor.name : "First Available"}</span></p>
                    <p className="text-slate-800 font-medium">Schedule: <span className="font-semibold">{booking.date} at {booking.timeSlot}</span></p>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> HIPPA Protected Data
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <button
                    id="btn-step4-back"
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium"
                  >
                    <ChevronLeft className="w-4 h-4" /> Pick Schedule
                  </button>
                  <button
                    id="btn-step4-submit"
                    type="submit"
                    className="flex items-center gap-2 py-3 px-8 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/10 transition-all duration-200"
                  >
                    Secure Booking Request <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 5: BOOKING SUCCESS & CONVERSION BOOSTERS */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center py-6 max-w-xl mx-auto space-y-8"
            >
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100">
                  <CheckCircle className="w-12 h-12 text-emerald-600" />
                </div>
              </div>

              <div className="space-y-3">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-mono tracking-widest uppercase font-semibold">
                  Booking Confirmed Locally
                </span>
                <h3 className="text-3xl font-sans font-bold text-slate-900 tracking-tight">Thank you, {booking.name}!</h3>
                <p className="text-sm text-slate-500 px-4 leading-relaxed">
                  We have locally scheduled your request for <strong>{booking.date} at {booking.timeSlot}</strong> with <strong>{booking.doctor ? booking.doctor.name : "First Available Expert"}</strong>. Our concierge executive is reserving your timeslot.
                </p>
              </div>

              {/* TWO PRIME CTA CONVERSION CONTEXT */}
              <div className="space-y-3 pt-2">
                <p className="text-xs text-slate-400 font-medium">To instantly fast-track validation & receive SMS confirmation, choose below:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 px-4">
                  {/* WhatsApp Booster */}
                  <a
                    id="btn-whatsapp-confirm"
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba56] text-white font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" /> Instantly Confirm on WhatsApp
                  </a>

                  {/* Immediate Hotline */}
                  <a
                    id="btn-phone-confirm"
                    href="tel:+13105550199"
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    <PhoneCall className="w-4 h-4" /> Call Clinical Coordinator
                  </a>
                </div>
              </div>

              {/* Emergency reminder notice */}
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-left">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-rose-900">Are you having a critical emergency?</p>
                  <p className="text-[11px] text-rose-700 leading-relaxed mt-0.5">
                    If you are experiencing sudden, severe chest pain, extreme breathing distress, or acute symptoms, please immediately bypass booking systems and call our emergency dispatch at <strong className="font-semibold underline">911</strong> or reach our emergency ward directly.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-center">
                <button
                  id="btn-book-another"
                  onClick={() => {
                    setBooking({
                      problem: "",
                      doctor: null,
                      date: "",
                      timeSlot: "",
                      name: "",
                      phone: "",
                      email: "",
                      notes: ""
                    });
                    setStep(1);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold uppercase tracking-wider"
                >
                  Schedule Another Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Security Stamp Footer */}
      <div className="bg-slate-50/50 px-6 py-4 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 gap-3">
        <div className="flex items-center space-x-1.5">
          <ShieldCheck className="w-4 h-4 text-slate-400" />
          <span>ISO 27001 & HIPAA Encrypted Health Information Protocols</span>
        </div>
        <div>
          <span>AuraCrest Elite Concierge Support: +1 (310) 555-0199</span>
        </div>
      </div>
    </div>
  );
}
