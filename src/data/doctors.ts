export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialization: string;
  experience: string;
  image: string;
  education: string[];
  bio: string;
  availableToday: boolean;
  rating: number;
  reviewsCount: number;
  languages: string[];
}

export const DOCTORS: Doctor[] = [
  {
    id: "dr-eleanor-vance",
    name: "Dr. Eleanor Vance, FACC",
    title: "Chief of Cardiology",
    specialization: "Interventional Cardiology",
    experience: "18+ Years",
    image: "/src/assets/images/dr_eleanor_vance_1783342675833.jpg",
    education: [
      "Fellowship in Interventional Cardiology, Harvard Medical School",
      "Residency in Internal Medicine, Johns Hopkins Hospital",
      "MD, Stanford University School of Medicine"
    ],
    bio: "Dr. Vance is a pioneer in minimally invasive transcatheter valve therapies and precision cardiac care. She is dedicated to combining state-of-the-art technology with customized lifestyle plans.",
    availableToday: true,
    rating: 4.9,
    reviewsCount: 342,
    languages: ["English", "Spanish"]
  },
  {
    id: "dr-marcus-chen",
    name: "Dr. Marcus Chen, FAANS",
    title: "Director of Neurosurgery & Spine",
    specialization: "Neurology & Minimally Invasive Spine Surgery",
    experience: "20+ Years",
    image: "/src/assets/images/dr_marcus_chen_1783342692552.jpg",
    education: [
      "Fellowship in Complex Spine Surgery, Mayo Clinic",
      "Residency in Neurosurgery, UCSF Medical Center",
      "MD, Columbia University Vagelos College of Physicians and Surgeons"
    ],
    bio: "Dr. Chen is globally recognized for his work in endoscopic spine surgery and advanced neuro-oncology. He focuses on restoring neural function and eliminating pain with micrometric precision.",
    availableToday: true,
    rating: 5.0,
    reviewsCount: 418,
    languages: ["English", "Mandarin"]
  },
  {
    id: "dr-sarah-jenkins",
    name: "Dr. Sarah Jenkins, FAAOS",
    title: "Chief of Orthopedics",
    specialization: "Robotic Joint Replacement & Sports Medicine",
    experience: "15+ Years",
    image: "/src/assets/images/dr_sarah_jenkins_1783342709870.jpg",
    education: [
      "Fellowship in Adult Reconstructive Surgery, Cleveland Clinic",
      "Residency in Orthopedic Surgery, Massachusetts General Hospital",
      "MD, Yale School of Medicine"
    ],
    bio: "Dr. Jenkins specializes in computerized, robotic-assisted knee and hip replacements. Her patient-first methodology focuses on achieving rapid mobility recovery and drug-free pain relief.",
    availableToday: false,
    rating: 4.9,
    reviewsCount: 289,
    languages: ["English", "French"]
  }
];
