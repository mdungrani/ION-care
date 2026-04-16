"use client";

import { FileType2, Shield } from "lucide-react";
import { useModal } from "../providers/ModalProvider";

export const packages = [
  {
    title: "HYPERTENSION/ BLOOD PRESSURE",
    subtitle: "Includes : Following 5 Tests",
    tags: ["Lipid profile", "BUN", "Creatinine", "Electrolytes", "FBS"],
    mrp: "₹1930",
    price: "₹749"
  },
  {
    title: "CHOLESTEROL & DIABETES MONITORING",
    subtitle: "Includes : Following 2 Tests",
    tags: ["Lipid profile", "HBA1C"],
    mrp: "₹1200",
    price: "₹499"
  },
  {
    title: "BASIC DIABETES CHECKUP",
    subtitle: "Includes : Following 7 Tests",
    tags: ["FBS", "HBA1C", "CUE", "Lipid profile", "Creatinine", "Uric Acid", "Blood urea"],
    mrp: "₹1200",
    price: "₹999"
  },
  {
    title: "BASIC HEART CHECKUP",
    subtitle: "Includes : Following 8 Tests",
    tags: ["CBC", "Hs-CRP", "SGPT", "RBS", "SGOT", "T3,T4,TSH", "Lipid profile", "Electrolyte profile"],
    mrp: "₹3380",
    price: "₹1299"
  },
  {
    title: "ADVANCE DIABETES CHECKUP",
    subtitle: "Includes : Following 13 Tests",
    tags: ["FBS", "PP2BS", "HBA1C", "Lipid profile", "RFT+Electrolytes", "CBC", "Calcium", "Phosphorus", "T3,T4,TSH", "VIT-D3", "LFT", "CUE", "Microalbumin"],
    mrp: "₹6770",
    price: "₹2699"
  },
  {
    title: "ALCOHOL IMPACT CHECKUP-LIVER & KIDNEY PANEL",
    subtitle: "Includes : Following 10 Tests",
    tags: ["Creatinine", "Chloride", "T. Bilirubin", "GGT", "SGOT", "SGPT", "S.ALP", "Albumin Globulin Ratio", "Calcium", "Albumin,total protein", "Urea", "Uric Acid", "Potassium", "Sodium", "Phosphorus"],
    mrp: "₹3070",
    price: "₹1500"
  },
  {
    title: "ARTHRITIS PROFILE PACKAGE",
    subtitle: "Includes : Following 7 Tests",
    tags: ["CBC", "Creatinine kinase", "RA", "CPK", "Uric Acid", "Ionised Calcium", "Creatinine"],
    mrp: "₹2230",
    price: "₹1199"
  },
  {
    title: "VITAMIN & MINERAL SCREENING PACKAGE",
    subtitle: "Includes : Following 10 Tests",
    tags: ["Calcium", "Phosphorus", "Potassium", "Magnesium", "Chloride", "Hemoglobin", "VIT B12", "VIT D3", "S.IRON", "Sodium"],
    mrp: "₹3390",
    price: "₹1499"
  },
  {
    title: "ADVANCED HEART CHECKUP",
    subtitle: "Includes : Following 11 Tests",
    tags: ["CBC", "hs-CRP", "RBS", "lipid profile", "RFT+Electrolytes", "ECG", "CUE", "T3,T4,TSH", "HBA1C", "homocystein", "Cardiac Risk Factor"],
    mrp: "₹7000",
    price: "₹3499"
  },
  {
    title: "STD PANEL",
    subtitle: "Includes : Following 5 Tests",
    tags: ["Chlamydia Ab IGG", "Herpes Simplex Virus-1&2 IGG", "Hiv-1&2 Ab", "VDRL", "Herpes simplex virus-1&2 IGM"],
    mrp: "₹2380",
    price: "₹1850"
  },
  {
    title: "PCOS PANEL",
    subtitle: "Includes : Following 8 Tests",
    tags: ["TSH", "FBS", "FSH", "LH", "LH/FSH ratio", "Prolactin", "F.Insulin", "T.Testosterone"],
    mrp: "₹2500",
    price: "₹1099"
  },
  {
    title: "FERTILITY TEST PACKAGE BASIC",
    subtitle: "Includes : Following 6 Tests",
    tags: ["T3,T4,TSH", "Progesterone", "FSH", "LH", "Prolactin", "E2estradiol / Estrogen"],
    mrp: "₹2750",
    price: "₹899"
  },
  {
    title: "HAIRFALL ASSESSMENT",
    subtitle: "Includes : Following 6 Tests",
    tags: ["Iron studies", "TSH", "CBC", "VIT B12", "VIT D2+D3", "Calcium"],
    mrp: "₹3130",
    price: "₹1850"
  },
  {
    title: "SKIN CARE PACKAGE",
    subtitle: "Includes : Following 6 Tests",
    tags: ["CBC", "HBA1C", "ESR", "T3,T4 ,TSH", "VITB 12", "VIT D"],
    mrp: "₹2900",
    price: "₹1199"
  },
  {
    title: "CANCER MARKER TEST - MALE",
    subtitle: "Includes : Following 5 Tests",
    tags: ["S.CEA(intestine)", "S.CA19.9(Pancreas)", "S.AFP(liver)", "S.Free PSA(Prostate)", "S.HGC Total(Testicle)"],
    mrp: "₹3300",
    price: "₹1599"
  },
  {
    title: "CANCER MARKER TEST - FEMALE",
    subtitle: "Includes : Following 4 Tests",
    tags: ["S.CEA(intestine)", "S.CA19.9(Pancreas)", "S.CA 125(Ovary)", "S.CA 15.3(Breast)"],
    mrp: "₹3300",
    price: "₹1700"
  },
  {
    title: "THYROID CHECKUP ADVANCED",
    subtitle: "Includes : Following 7 Tests",
    tags: ["TSH", "Free T3", "Free T4", "CBC", "Lipid Profile", "Thyroidperoxidase Ab (antimicrosomal ab)", "Antithyroglobulin Ab"],
    mrp: "₹2540",
    price: "₹1999"
  },
  {
    title: "FIGHT THE FAT PACKAGE",
    subtitle: "Includes : Following 7 Tests",
    tags: ["CBC", "Calcium", "HsCRP", "Liver profile(GGT)", "FBS", "T3,T4,TSH", "Cholesterol"],
    mrp: "₹2380",
    price: "₹1250"
  },
  {
    title: "STRESS LEVEL PACKAGE",
    subtitle: "Includes : Following 3 Tests",
    tags: ["CBC", "ESR", "S.Cortisol(7am-9am)"],
    mrp: "₹950",
    price: "₹699"
  },
  {
    title: "COVID IMMUNITY CHECK",
    subtitle: "Includes : Following 5 Tests",
    tags: ["CBC", "CRP", "VIT-D", "Covid Antibodies", "Iron Studies"],
    mrp: "₹2800",
    price: "₹1899"
  },
  {
    title: "BASIC HEALTH CHECK UP",
    subtitle: "Includes : Following 7 Tests",
    tags: ["CBC", "Lipid Profile", "Kidney Function Test", "Liver Function Test", "Thyroid Function Test", "FBS", "HBA1C"],
    mrp: "₹4040",
    price: "₹1999"
  },
  {
    title: "BASIC EXTENDED HEALTH CHECK UP",
    subtitle: "Includes : Following 5 Tests",
    tags: ["CBC", "Lipid Profile", "Kidney Function Test", "Liver Function Test", "Thyroid Function Test"],
    mrp: "₹4040",
    price: "₹1199"
  },
  {
    title: "ADVANCE HEALTH CHECK UP < 40 YEARS",
    subtitle: "Includes : Following 18 Tests",
    tags: ["CBC", "U<RM", "Lipid Profile", "Liver Function Test", "S.Prolactin", "Thyroid Function Test", "Kidney Function Test", "FBS", "Vitamin D", "S. Phosphorus", "S. Calcium", "PSA", "LH", "Vitamin B12", "HBA1C", "Testosterone", "S. Iron With TIBC", "Total"],
    mrp: "₹7400",
    price: "₹2999"
  },
  {
    title: "ADVANCE HEALTH CHECK UP > 40 YEARS",
    subtitle: "Includes : Following 31 Tests",
    tags: ["CBC", "U<RM", "Lipid Profile", "Liver Function Test", "FBS", "ECG", "Kidney Function Test", "Thyroid Function Test", "Vitamin D", "Vitamin B12", "S. Calcium", "S. Phosphorus", "Insulin", "S. Iron With TIBC", "S.RA", "ESR", "VDRL", "Microalbumin", "Physician Consultation", "Male | HBSAG | HCV | CRP | PSA | Total Testosterone", "Female | HBSAG | CA-125 | FSH | LH | S.Prolactin"],
    mrp: "₹13500",
    price: "₹4299"
  }
];

export default function HealthCheckupsContent() {
  const { openModal } = useModal();
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-2 mb-24 animate-fade-in-up">
      <div className="text-center mb-16 text-gray-600 max-w-3xl mx-auto font-medium">
        Explore our comprehensive range of health checkup packages. We offer full-body profiling from essential vitals to specific advanced markers at incredibly competitive rates. Select a package below to secure your appointment.
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
        {packages.map((pkg, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group text-left">
            <div className="bg-primary/90 group-hover:bg-primary transition-colors p-5 border-b border-primary-dark">
              <h3 className="text-white font-bold text-[15px] leading-snug uppercase tracking-wide">
                {pkg.title}
              </h3>
            </div>
            
            <div className="p-6 md:p-8 flex-1 flex flex-col bg-gray-50/30">
              <p className="font-extrabold text-gray-900 mb-5 text-[15px] flex items-center gap-2">
                <FileType2 className="w-4 h-4 text-accent" /> {pkg.subtitle}
              </p>
              
              <div className="flex flex-wrap gap-2.5 mb-10 flex-1 content-start">
                {pkg.tags.map((tag, j) => {
                   if (tag.includes(" | ")) {
                     const parts = tag.split(" | ");
                     const label = parts[0];
                     const subs = parts.slice(1);
                     return (
                        <div key={j} className="w-full flex flex-wrap gap-2 mt-2 p-3 bg-white border border-gray-200 rounded-xl shadow-sm">
                           <span className="w-full font-bold text-primary text-xs flex items-center gap-1.5 uppercase">
                             <span className="w-2 h-2 rounded-full bg-primary/30"></span> {label}
                           </span>
                           {subs.map((s, k) => (
                             <span key={k} className="px-3 py-1 bg-gray-50 border border-gray-200 text-gray-700 text-[11px] font-semibold rounded-lg shrink-0">
                               {s}
                             </span>
                           ))}
                        </div>
                     )
                   }
                   return (
                      <span key={j} className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-[12px] font-medium rounded-lg shadow-sm">
                        {tag}
                      </span>
                   )
                })}
              </div>
              
              <div className="p-5 bg-gray-50 flex items-center justify-between mt-auto">
                <button 
                  onClick={() => openModal(`Health Checkup - ${pkg.title}`)}
                  className="bg-primary hover:bg-primary-dark text-white px-7 py-3 rounded-xl font-bold text-[14px] transition-colors shadow-md hover:shadow-lg inline-flex items-center gap-2"
                >
                  Book Now 
                </button>
                <div className="text-[11px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-wider">
                  <Shield className="w-3.5 h-3.5" /> NABL Approved
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
