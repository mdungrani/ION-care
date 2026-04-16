import { Play, HeartPulse, ShieldCheck, Stethoscope, ClipboardCheck, Activity } from "lucide-react";

export default function ElderlyCareContent() {
  return (
    <div className="text-left w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-8 mb-20 animate-fade-in-up">
      
      {/* Hero Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
        <div className="col-span-1 lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-6">
            <p className="text-gray-800 font-medium leading-relaxed text-[17px]">
              Elderly face physical, cognitive difficulties and emotional problems hampering their daily routine activities and cause growing concern for their families.
            </p>
            <p className="text-gray-800 font-medium leading-relaxed text-[17px]">
              Disease like arthritis, paralysis or any other illness causing physical impairment.
            </p>
            <p className="text-gray-800 font-medium leading-relaxed text-[17px]">
              Memory loss, poor judgement and dementia impair their ability to live safely and independently.
            </p>
            <p className="text-gray-800 font-medium leading-relaxed text-[17px]">
              Emotional issues like loneliness, social awkwardness, irritability after suffering from long duration of illness and thereby tend to have suicidal thoughts.
            </p>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 relative group overflow-hidden rounded-3xl shadow-sm min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Elderly companionship and care" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent"></div>
        </div>
      </div>

      {/* Services Banner */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 lg:p-12 text-white shadow-lg relative overflow-hidden flex items-center mb-16">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
        <p className="font-bold text-xl lg:text-2xl leading-relaxed relative z-10 text-white max-w-4xl mx-auto text-center">
          ION care provides them with attendant services which help them from assisted living &amp; companionship to nursing care, health screenings, particular disease care like diabetes, heart disease, parkinson&apos;s, Alzheimer&apos;s etc.
        </p>
      </div>

      {/* Nurses Info */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden shadow-sm flex flex-col items-center text-center gap-6">
         <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mb-2">
           <Stethoscope className="w-8 h-8 text-primary" />
         </div>
         <p className="text-gray-700 font-medium leading-relaxed text-[17px] max-w-3xl">
           Ion care nurses are educated and trained to care for elderly patients and understand their specific health needs.
         </p>
         <p className="text-gray-700 font-medium leading-relaxed text-[17px] max-w-3xl">
           They provide patient-focused care to a vulnerable population with the ability to greatly improve their patients&apos; quality of life.
         </p>
         <p className="text-gray-700 font-medium leading-relaxed text-[17px] max-w-3xl">
           They understand that conditions regarded as minor in a younger adult can quickly become serious or even life-threatening for an elderly person.
         </p>
      </div>

      {/* How do our nurses provide elderly care Section */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-2">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          How do our nurses provide elderly care ?
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Patient Care */}
        <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/30 group">
          <h4 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-4 border-b border-gray-50 pb-5">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
              <ClipboardCheck className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
            </div>
            Patient care
          </h4>
          <ul className="space-y-5">
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Assisting patients with basic needs including bathing, dressing and eating.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Encouraging patients to do as much as possible for themselves to help them feel independent.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Organising and administering medications according to the care plan.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Helping patients to exercise and administering therapies such as limb massages.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Planning, creating and managing patient health and care plans.
            </li>
          </ul>
        </div>

        {/* Health Assessment */}
        <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/30 group">
          <h4 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-4 border-b border-gray-50 pb-5">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
              <HeartPulse className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
            </div>
            Health assessment
          </h4>
          <ul className="space-y-5">
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Assisting physicians with physical exams and procedures to assess a patient&apos;s mental health and cognitive abilities
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Recognizing the range of geriatric health problems such as mental declines, incontinence, falls and changes to sleep patterns.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Assessing patients&apos; ability to perform daily routine tasks and self-care.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Monitoring patients daily to ensure that care plans remain appropriate to patient needs.
            </li>
            <li className="flex gap-4 text-gray-800 font-medium text-[16px]">
              <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> Recording all relevant information and vital signs accurately and completely in the patient notes and database.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
