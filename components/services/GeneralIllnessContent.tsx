"use client";

import { 
  HeartPulse, Brain, Bone, Droplet, Users, Scissors, Ear, Eye, Scale,
  Stethoscope, Activity, Sparkles, Filter, Wind, Baby, ShieldAlert, FlaskConical, CircleDot
} from "lucide-react";
import { useModal } from "../providers/ModalProvider";

const specialties = [
  {
    title: "Consultant Physician",
    subtitle: "General Illness Related",
    details: "Fever, Vomiting, Loose motion, Cough, Fatigue, general physician/internal medicine, Bodyache, Sugar related(DIABETES), High bp, Low bp, Throat pain, Sore throat Sneezing, Stomach pain, Anxiety Joint pain, Difficulty breathing, Chest pain, Cold.",
    icon: Stethoscope
  },
  {
    title: "Cardiologist",
    subtitle: "Heart related",
    details: "Chest pain, Gabhraman, Fast heart rate, Slow heart rate, Bp high/low, diffficulty breathing, heart blockage.",
    icon: HeartPulse
  },
  {
    title: "Nephrologist",
    subtitle: "Kidney related",
    details: "Foul smell urine, foamy urine, kidney stone, urine infection, kidney transplant, Swelling around eyes/face, Dark colored urine, Red urine, Brown urine.",
    icon: Filter
  },
  {
    title: "Neurologist",
    subtitle: "Brain related",
    details: "Numbness, Lethargy, Abnormal movements, Giddiness(chakkar), Headache, Migraine, difficulty in speech, loss of sensation(skin), abnormal sensation, pins & needle sensation, epilepsy, Weakness Weakness in limb movements, Memory disturbance/loss, Loss of smell, Lightheadedness, Asymmetry face, Difficulty to concentrate, Pain over face.",
    icon: Brain
  },
  {
    title: "Endocrinologist",
    subtitle: "Hormone related",
    details: "Excess sweating, Sugar diabetes related, Tremors, Swelling around eyes /face, Obesity, Growth disturbance, Short height, Gynecomastia, Delayed puberty, Excess urine, Weight loss, Weight gain, Increased thirst, Increased hunger, Excess anger.",
    icon: Activity
  },
  {
    title: "Gastroenterologist",
    subtitle: "Stomach, Liver, Pancreas related",
    details: "Frequent bowel movements, flatulence, Heart burn, Abdominal pain, Decreased appetite, Constipation, Loose motion, Vomiting, Indigestion, Belching, Blood in vomit, Blood in stool, Jaundice (piliya), Yellow eyes, Yellow urine, Piles, Difficulty in swallowing, Abdominal distension, Liver related, Pancreas related, Green stool, Sticky stools, Regurgitation.",
    icon: FlaskConical
  },
  {
    title: "Rheumatologist",
    subtitle: "Allergy & autoimmune related",
    details: "Backpain, Joint pain, Neck pain, Arthritis, Knee pain, Hip pain, Elbow pain, Muscle pain.",
    icon: CircleDot
  },
  {
    title: "Dermatologist",
    subtitle: "Skin related",
    details: "Rashes, Pigmentation, White spots, Skin allergy, Hairfall, Acne, Pimples, Crack skin, Dry skin, Baldness, Skin discoloration, Peeling skin, Nail changes, Itching, Dark circles.",
    icon: Sparkles
  },
  {
    title: "Psychiatry",
    subtitle: "Mental Illness related",
    details: "Anxiety, Depression, Panic attack, Addiction problem, Sex problem, Sleep disturbance, Excess anger, Mood changes/swings, Performance issues, Nightfall.",
    icon: Users
  },
  {
    title: "Chest physician",
    subtitle: "Chest illness related",
    details: "Chronic Cough, Difficulty in breathing, Blood in cough, night sweats, shortness of breath, foul smell breath, Weight loss, Snoring, Chest allergy, Asthma.",
    icon: Wind
  },
  {
    title: "Pediatrician",
    subtitle: "General illness Age < 14 years",
    details: "Fever, Vomiting, Loose motion, Cough, Fatigue, general physician/internal medicine, Bodyache, Sugar related(Diabetes), High bp, Low bp, Throat pain, Sore throat, Sneezing, Stomach pain, Joint pain, Difficulty breathing, Chest pain, Cold.",
    icon: Baby
  },
  {
    title: "Gynecologist",
    subtitle: "Gynec. related problems",
    details: "Period disturbance, Pregnancy, Vaginal bleeding, Pain in lower abdomen (female), Infertility, Family planning, Nipple discharge, Vaginal discharge, Vaginal odor.",
    icon: Users
  },
  {
    title: "Oncologist",
    subtitle: "Cancer related",
    details: "Cancer related, Blood Cancer, Chemotherapy Related",
    icon: ShieldAlert
  },
  {
    title: "Hematologist",
    subtitle: "Blood disorder related",
    details: "Aplastic anemia, Pancytopenia, Blood disorder related, Low HB, Sickle cell disease, Blood Cancer.",
    icon: Droplet
  },
  {
    title: "Orthopedic surgeon",
    subtitle: "Fracture and injury related surgery",
    details: "Pain in arm, Back Pain, Joint pain, Neck pain, Shoulder pain, Leg pain, Fracture, Arthritis, Knee pain, Hip pain, Elbow pain, Wrist pain, Ankle pain, Foot pain, Sprain, Muscle pain, Uric acid problem.",
    icon: Bone
  },
  {
    title: "Urologist",
    subtitle: "Kidney and prostate surgery related",
    details: "",
    icon: Filter
  },
  {
    title: "Colorectal Surgeon",
    subtitle: "Colon surgery related",
    details: "",
    icon: Stethoscope
  },
  {
    title: "Spine surgeon",
    subtitle: "Spine surgery related",
    details: "",
    icon: Bone
  },
  {
    title: "Cardiothoracic surgeon",
    subtitle: "Heart surgery related",
    details: "",
    icon: HeartPulse
  },
  {
    title: "Neuro-surgeon",
    subtitle: "Brain surgery related",
    details: "",
    icon: Brain
  },
  {
    title: "Onco-surgeon",
    subtitle: "Cancer surgery related",
    details: "",
    icon: ShieldAlert
  },
  {
    title: "Plastic surgeon",
    subtitle: "Plastic and cosmetic surgery",
    details: "",
    icon: Scissors
  },
  {
    title: "Vascular surgeon",
    subtitle: "Varicose vein and pvd related surgery",
    details: "",
    icon: Activity
  },
  {
    title: "Otorhinolaryngologist",
    subtitle: "Ear, nose, throat surgery related",
    details: "",
    icon: Ear
  },
  {
    title: "Ophthalmologist",
    subtitle: "Eye surgery related",
    details: "",
    icon: Eye
  },
  {
    title: "Physiotherapist",
    subtitle: "Exercise related",
    details: "",
    icon: Activity
  },
  {
    title: "Bariatric surgeon",
    subtitle: "Obesity related surgery",
    details: "",
    icon: Scale
  },
  {
    title: "Occupational medicine",
    subtitle: "Occupational health & fitness related",
    details: "",
    icon: Activity
  },
  {
    title: "General Surgeon",
    subtitle: "Specialize in surgical procedures",
    details: "",
    icon: Scissors
  }
];

export default function GeneralIllnessContent() {
  const { openModal } = useModal();
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 xl:px-0 mt-8 mb-24 animate-fade-in-up">
        <div className="text-center mb-16 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
                General Illness &amp; Specialties
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-medium">
                Our comprehensive roster of medical professionals and specialized surgeons are available to consult and treat a massive variety of symptoms. Hover over a specialty below to learn about the conditions they treat.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8 gap-6">
            {specialties.map((spec, i) => {
               const Icon = spec.icon;
               return (
                <div key={i} className={`${spec.details ? "group/flipcard" : ""} relative bg-white border border-gray-100 rounded-[2rem] h-[320px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2`}>
                    
                    {/* Front side */}
                    <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 bg-white transition-all duration-500 z-10 ${spec.details ? "group-hover/flipcard:-translate-y-10 group-hover/flipcard:opacity-0" : ""}`}>
                        <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mb-6 border border-primary/10">
                            <Icon className="w-10 h-10 text-primary border-primary" />
                        </div>
                        <h2 className="text-[22px] font-bold text-gray-900 text-center mb-2 leading-tight tracking-tight">{spec.title}</h2>
                        <p className="text-gray-500 font-bold text-sm text-center px-4">{spec.subtitle}</p>
                    </div>
                    
                    {/* Back side (visible on hover only if details exist) */}
                    {spec.details && (
                      <div className="absolute inset-0 bg-white p-8 flex flex-col justify-center opacity-0 translate-y-8 group-hover/flipcard:translate-y-0 group-hover/flipcard:opacity-100 transition-all duration-500 text-gray-800 cursor-default z-20 border-t-4 border-t-accent">
                          <h3 className="font-bold text-lg mb-4 text-gray-900 leading-tight">{spec.subtitle}</h3>
                          <p className="text-gray-600 text-[14px] font-medium leading-relaxed max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                             {spec.details}
                          </p>
                      </div>
                    )}
                </div>
               );
            })}
        </div>

        <div className="buttons text-center mt-16 sticky bottom-6 z-10 flex justify-center">
            <button 
              onClick={() => openModal(`Consultation - General Illness`)}
              className="bg-primary hover:bg-primary-dark shadow-2xl hover:shadow-primary/40 text-white font-bold py-5 px-20 rounded-full text-xl transition-all transform hover:scale-105"
            >
                Book Consultation Now
            </button>
        </div>
    </div>
  );
}
