import { Play, Activity, CheckCircle2, ShieldPlus, Brain, Bone, ArrowRightCircle } from "lucide-react";

export default function PhysiotherapyContent() {
  return (
    <div className="text-left w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-8 mb-20 animate-fade-in-up">
      
      {/* Hero Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-stretch">
        <div className="col-span-1 lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-primary font-bold text-lg flex items-center gap-2 mb-4 tracking-wider uppercase">
              <Activity className="w-5 h-5" /> Physiotherapy
            </h3>
            <p className="text-gray-900 font-medium leading-relaxed text-[17px]">
              &quot;Physiotherapy is a field of medicine based on the study of physiology, neuroscience and anatomy. Its aim is simple to restore proper function to your body &amp; help you return to your usual activities and reduce the risk of further injury with help of techniques like range of motion exercise,soft tissue mobilisation, electrotherapy, cryotherapy, kinesio taping etc&quot;.
            </p>
            <p className="text-gray-900 font-medium leading-relaxed text-[17px]">
              &quot;In contrast to other branches of medicine, which tend to rely on drugs and surgery to treat injuries and diseases, physiotherapy uses physical methods such as massage, movement and exercise. Physiotherapy can be used to treat a specific injury, or it can be applied to enhance your general wellbeing&quot;.
            </p>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 relative group overflow-hidden rounded-3xl shadow-sm min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Physiotherapy rehabilitation exercises" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent"></div>
        </div>
      </div>

      {/* Why to See a Physiotherapist? */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-4">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          Why to See a Physiotherapist?
        </h3>
        <p className="text-gray-600 font-medium ml-16 mb-8">Some of the most common reasons people see a physiotherapist include:</p>
      </div>

      <div className="bg-white rounded-3xl p-8 lg:p-12 border border-gray-100 shadow-sm mb-20">
         <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {[
             { title: "Illness", desc: "After a prolonged illness or during/after an illness that impacts mobility, balance, or motor skills" },
             { title: "Chronic health condition", desc: "After a prolonged illness or during/after an illness that impacts mobility and balance." },
             { title: "Following surgery", desc: "After surgery, getting up and moving is a very important part of the healing process. If a body part such as a hand, foot, or back were affected, physiotherapy can help the patient regain use or compensate" },
             { title: "Injury", desc: "Injuries that leave the patient with a lot of pain or the inability to move can often be addressed through physiotherapy." },
             { title: "Ageing", desc: "As people age they experience changes in their bodies that impact movement and function. Physiotherapy can help them regain some of that function or teach them how to work with the loss." },
             { title: "Major health crisis", desc: "Heart attack, stroke, traumatic brain injury, and other health crises can leave a person with great difficulties in normal everyday function. Physiotherapy can help patients regain some or all of that function." },
             { title: "Improved physical performance", desc: "Athletes or even just patients who want to perform better in their fitness pursuits may turn to physiotherapy to learn strategies for maximising the body's potential for performance." },
             { title: "General wellness", desc: "Patients may begin physiotherapy to counteract the effects of ageing, learn skills for staying mobile and healthy, and staying flexible." }
           ].map((item, i) => (
             <li key={i} className="flex gap-4 group">
               <Play className="w-5 h-5 text-primary shrink-0 fill-current mt-1 group-hover:text-accent transition-colors" /> 
               <div>
                  <span className="font-bold text-primary group-hover:text-accent transition-colors block mb-1">{item.title}:</span>
                  <span className="text-gray-700 font-medium leading-relaxed">{item.desc}</span>
               </div>
             </li>
           ))}
         </ul>
      </div>

      {/* Advantages of ioncare home physiotherapy? */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-8">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          Advantages of ioncare home physiotherapy?
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
         {[
           { title: "Convenient", points: ["no fuss of travelling on roads.", "better time management."] },
           { title: "Effective", points: ["as effective as to visit traditional clinic if not more"] },
           { title: "Cost efficient", points: ["no travel cost.", "no time off work schedule."] },
           { title: "Personalised care", points: ["no divided attention", "better time management."] },
           { title: "Comfort", points: ["faster recovery"] }
         ].map((card, i) => (
           <div key={i} className="border border-gray-100 rounded-3xl bg-white shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex flex-col overflow-hidden group">
              <div className="bg-gray-50/50 p-6 border-b border-gray-100 group-hover:bg-primary/5 transition-colors">
                 <h4 className="font-bold text-primary text-xl text-center">{card.title}</h4>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center border-l-4 border-l-blue-500 m-4 rounded-xl">
                 <ul className="space-y-3">
                   {card.points.map((pt, j) => (
                     <li key={j} className="flex gap-3 text-gray-800 font-medium text-[15px]">
                       <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></span> {pt}
                     </li>
                   ))}
                 </ul>
              </div>
           </div>
         ))}
      </div>

      {/* Services Banner */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 lg:p-12 text-white shadow-lg relative overflow-hidden flex items-center justify-center text-center mb-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
        <p className="font-medium text-xl lg:text-2xl leading-relaxed relative z-10 text-white max-w-5xl mx-auto">
          We provide experienced physiotherapists at the comfort of your home working with a wide variety of conditions like musculoskeletal, neurological, postoperative or post-accident rehabilitation, elderly physiotherapy, etc.
        </p>
      </div>

      {/* Specific Physiotherapy Types */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mb-20">
         
         {/* Musculoskeletal */}
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group hover:border-primary/20 transition-all">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Bone className="w-6 h-6 text-primary" />
              </div>
              Musculoskeletal
            </h4>
            <p className="text-gray-700 font-medium leading-relaxed mb-8">
              When many people think of physiotherapy, they often think of Musculoskeletal physiotherapy, which is the branch of physiotherapy that deals with muscles and bones. Individuals seeking musculoskeletal physiotherapy are often looking for intervention to eliminate aches &amp; pains, increase strength &amp; conditioning, and improve general mobility.
            </p>
            <ul className="grid grid-cols-2 gap-y-4 gap-x-2">
               {["Arthritis", "low back pain", "Neck pain", "Tendinitis", "Post-fracture and dislocation", "Sprains and strains", "Aches and pains", "Whiplash"].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-800 font-bold text-[15px] items-center">
                    <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> {item}
                  </li>
               ))}
            </ul>
         </div>

         {/* Neurological */}
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group hover:border-primary/20 transition-all">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              Neurological
            </h4>
            <p className="text-gray-700 font-medium leading-relaxed mb-8">
              Neurological Physiotherapy is a specialty area of physiotherapy that focuses on the treatment of individuals with neurological conditions and disorders that impact the functioning of the brain, spinal cord, and nerves. Neurological physiotherapists are experienced and trained to treat neurological conditions with the aim of helping the patient regain movement and maximise independence. This is achieved by aiding in the development of new pathways through therapeutic exercise.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2">
               {["Cerebrovascular disease, including stroke", "Traumatic brain injuries", "Spinal cord injuries", "Multiple Sclerosis", "Parkinson's Disease", "Guillain barre syndrome", "Duchenne muscular dystrophy"].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-800 font-bold text-[15px] items-center">
                    <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> {item}
                  </li>
               ))}
            </ul>
         </div>

      </div>

      
      {/* Post-Operative and Elderly */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mb-20">
         
         {/* Post-Operative */}
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group hover:border-primary/20 transition-all flex flex-col">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <ShieldPlus className="w-6 h-6 text-primary" />
              </div>
              Post-Operative Rehabilitation
            </h4>
            <p className="text-gray-700 font-medium leading-relaxed mb-8">
              A physiotherapist can work with individuals after surgery to rehabilitate their operated area back to its full potential and functioning ability. In-home physiotherapy can be especially convenient after surgery, as many surgeons prohibit the patient from driving post-operatively for several weeks.
            </p>
            <ul className="space-y-4">
               {["Knee replacement surgery", "Hip replacement surgery", "Rotator cuff repair", "Fractures", "ACL, meniscal, and other knee surgery", "Open-heart or arthroscopic heart surgery", "Lumpectomy", "General medical procedures"].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-800 font-bold text-[15px] items-center">
                    <Play className="w-4 h-4 text-primary shrink-0 fill-current" /> {item}
                  </li>
               ))}
            </ul>
         </div>

         {/* Elderly Physiotherapy */}
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group hover:border-primary/20 transition-all flex flex-col">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              Elderly Physiotherapy
            </h4>
            <p className="text-gray-700 font-medium leading-relaxed mb-8">
              As we age, our bodies undergo a wide variety of changes. These changes can often impact the way we live our lives. Unfortunately, the changes our bodies undergo as we age are not always positive. Arthritis, reduced muscle and bone density, and the presence of age-related health conditions can cause older adults prone to fall, imbalance so they tend to give up certain activities. On the more drastic end of the spectrum, older adults may lose their ability to remain independent. Fortunately, physiotherapy has been shown to slow down, and even reverse, the age related changes that our bodies go through.
            </p>
            
            <h5 className="font-bold text-gray-900 mb-4">We offer:</h5>
            <ul className="space-y-4">
               {["Medical exercise programs catered to those with multiple comorbidities.", "Strength and mobility exercise programs to help seniors maintain independence.", "Supervised in-home exercise programs that are safe and effective."].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-800 font-bold text-[15px] items-start">
                    <Play className="w-4 h-4 text-primary shrink-0 fill-current mt-1" /> {item}
                  </li>
               ))}
            </ul>
         </div>

      </div>

      {/* Session Checklist */}
      <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 lg:p-12">
        <h4 className="font-extrabold text-2xl text-gray-900 mb-8 flex items-center gap-3">
          <CheckCircle2 className="w-8 h-8 text-secondary" />
          How to make sure you make most of physiotherapy sessions at home?
        </h4>
        
        <ul className="space-y-6">
          <li className="flex gap-4">
             <ArrowRightCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
             <div>
               <p className="font-bold text-gray-900 mb-2">Discuss with your physiotherapist about.</p>
               <ul className="ml-2 grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                 {[
                   "how the pain started.",
                   "what is the nature of the.",
                   "how long you have been facing the problem.",
                   "what exactly are your areas of pain.",
                   "what level of function you would like to achieve through your sessions."
                 ].map((sub, i) => (
                    <li key={i} className="flex gap-2 text-gray-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></span> {sub}
                    </li>
                 ))}
               </ul>
             </div>
          </li>
          <li className="flex gap-4 items-start">
             <ArrowRightCircle className="w-6 h-6 text-primary shrink-0" />
             <p className="font-bold text-gray-800">Physiotherapist will need to evaluate your joint stability and movement so wear comfortable clothing which doesn&apos;t hamper your movement.</p>
          </li>
          <li className="flex gap-4 items-start">
             <ArrowRightCircle className="w-6 h-6 text-primary shrink-0" />
             <p className="font-bold text-gray-800">A physiotherapist might bring some small exercise equipment so choose a spacious spot in your house, which is well ventilated, well lit, and free from any clutter.</p>
          </li>
          <li className="flex gap-4 items-start">
             <ArrowRightCircle className="w-6 h-6 text-primary shrink-0" />
             <p className="font-bold text-gray-800">To regain your desired body part function, stay attentive, punctual &amp; consistent to the exercises.</p>
          </li>
        </ul>
      </div>

    </div>
  );
}
