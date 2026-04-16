import { Play, Syringe, ShieldCheck, HeartPulse, Stethoscope, ClipboardPlus } from "lucide-react";

export default function NursingCareContent() {
  return (
    <div className="text-left w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-8 mb-20 animate-fade-in-up">
      
      {/* Hero Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-stretch">
        <div className="col-span-1 lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-primary font-bold text-lg flex items-center gap-2 mb-4 tracking-wider uppercase">
              <Syringe className="w-5 h-5" /> Professional Care
            </h3>
            <p className="text-gray-900 font-medium leading-relaxed text-[20px] md:text-[22px]">
              Ion care provides you with qualified nurses and skilled health attendants to give better nursing services easier in the comfort of your home which will help you to get better support you need to stay well.
            </p>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 relative group overflow-hidden rounded-3xl shadow-sm min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Professional nursing care at home" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent"></div>
        </div>
      </div>

      {/* Nursing Services List */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-4">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          We can help you to get the support you need for following nursing services:
        </h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-14 mb-20">
        <div className="col-span-1 xl:col-span-8">
          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-gray-100 shadow-sm">
             <ul className="space-y-6">
               <li className="flex gap-4 text-gray-800 font-medium text-[17px] items-center">
                 <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> 
                 Wound Care: Simple, Acute, Chronic &amp; Complex Management.
               </li>
               <li className="flex gap-4 text-gray-800 font-medium text-[17px] items-center">
                 <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> 
                 Iv fluids &amp; medication Management.
               </li>
               <li className="flex gap-4 text-gray-800 font-medium text-[17px] items-center">
                 <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> 
                 Health Education &amp; Prevention Management.
               </li>

               <div className="my-8 bg-gray-50 p-6 rounded-2xl border-l-4 border-accent flex items-center gap-4">
                  <HeartPulse className="w-6 h-6 text-accent shrink-0" />
                  <p className="text-gray-900 font-bold text-[17px]">
                    Health Status Assessments including Blood Pressure and Diabetes Management.
                  </p>
               </div>

               <li className="flex gap-4 text-gray-800 font-medium text-[17px] items-center">
                 <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> 
                 Post Surgery Recovery including assistance with domestic tasks.
               </li>
               <li className="flex gap-4 text-gray-800 font-medium text-[17px] items-center">
                 <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> 
                 Catheter Care.
               </li>
               <li className="flex gap-4 text-gray-800 font-medium text-[17px] items-center">
                 <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> 
                 Palliative Care.
               </li>
             </ul>
          </div>
        </div>

        <div className="col-span-1 xl:col-span-4 hidden xl:block">
          <div className="sticky top-32 space-y-8">
             <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group h-[450px]">
              <img 
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Health assessment" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                 <p className="text-white font-bold text-lg">Compassionate bedside care and detailed assessments.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specialised Disease Care */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 md:p-14 lg:p-16 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
        
        <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20 backdrop-blur-md relative z-10">
          <Stethoscope className="w-10 h-10 text-white" />
        </div>
        
        <div className="relative z-10 space-y-6">
          <h4 className="text-3xl font-bold mb-8">Specialised disease care</h4>
          
          <p className="font-medium text-[17px] leading-relaxed text-blue-50">
            Certain diseases where a patient suffers for prolonged duration like stroke,cancer,copd,trauma etc . Family members face a lot of difficulties in taking them to hospitals. That&apos;s when we come in with our home based personalised care.
          </p>
          
          <div className="bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-sm mt-8">
            <p className="font-medium text-[17px] leading-relaxed text-white">
              After our primary health care provider will take the history of the patient ,we make a personalised care plan with guidance of a specialist doctor for a particular ailment and requirements of the patient. As per detailed instruction from a specialist doctor we will provide skilled nurses for 12/24 hour duration on a daily basis to take care of the patient.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
