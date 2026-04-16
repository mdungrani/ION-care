"use client";

import { Sparkles, Sprout, Heart, BookOpen, Ban, Smile, Plus, ShieldCheck } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";

export default function GarbhaSanskarContent() {
  const { openModal } = useModal();
  return (
    <div className="text-left w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-8 mb-20 animate-fade-in-up">

      {/* Hero Intro Section */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-12 mb-16 shadow-sm flex flex-col md:flex-row gap-10 items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

        <div className="flex-1 relative z-10">
          <p className="text-gray-800 font-medium leading-relaxed mb-6 text-[17px]">
            <span className="text-4xl text-primary font-serif font-bold leading-none mr-2">&quot;</span>
            We have all heard the tale of the glorious hero Abhimanyu from the Mahabharata, who learnt the art of warfare in his mother&apos;s womb. According to our ancient Indian scriptures, a child starts absorbing thoughts, emotions, and values even before birth, and the knowledge imparted to a child in the womb has an effect on his entire life. The values given to the child in the womb during pregnancy are known as Garbh Sanskar.
          </p>
          <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl relative z-10 border-l-4 border-l-accent">
            <p className="text-gray-800 font-medium leading-relaxed text-[17px]">
              Garbh Sanskar consists of all the changes a mother brings to her behaviour and routine in order to stay happy and positive so as to provide an optimistic environment for the growth of her baby.
            </p>
          </div>
        </div>

        <div className="w-full md:w-5/12 h-[350px] shrink-0 rounded-[2rem] overflow-hidden shadow-lg group relative">
          <img
            src="/garbh-sanskar.jpg"
            alt="Peaceful meditation during pregnancy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent"></div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-2">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          Benefits of Garbh Sanskar
        </h3>
        <p className="text-gray-500 font-medium ml-16">Positive impacts for both you and your developing baby.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
        {[
          { text: "Establish strong bonding between mother and unborn child.", icon: <Heart className="w-7 h-7 text-primary" /> },
          { text: "Provides a positive environment during pregnancy.", icon: <Sparkles className="w-7 h-7 text-primary" /> },
          { text: "Improves physical and mental growth of your unborn baby.", icon: <Sprout className="w-7 h-7 text-primary" /> },
          { text: "Helps in the birth of intelligent and beautiful baby.", icon: <Smile className="w-7 h-7 text-primary" /> }
        ].map((benefit, i) => (
          <div key={i} className="bg-white border border-gray-100 shadow-sm p-6 lg:p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all flex items-center gap-6 group">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
              {benefit.icon}
            </div>
            <p className="text-gray-900 font-bold text-[16px] leading-relaxed">{benefit.text}</p>
          </div>
        ))}
      </div>

      {/* Techniques Section */}
      <div className="mb-12">
        <h3 className="text-sm font-bold text-gray-900 tracking-wider uppercase bg-gray-100 inline-block px-4 py-2 rounded-lg">
          Some of the basic techniques for Garbh Sanskar:
        </h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-14">
        <div className="col-span-1 xl:col-span-8 space-y-8">

          {/* Maintain a Positive Attitude */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Smile className="w-5 h-5 text-primary" />
              </div>
              Maintain a Positive Attitude
            </h4>
            <p className="text-gray-700 font-medium text-[15px] leading-loose">
              If a mother remains calm and composed, then positive energy flows through her body, which has a direct effect on the child. If a mother is stressed during pregnancy, her body releases catecholamines in response to emotional or physical stress. This has a negative impact on the child. Also, when a child is exposed to a negative environment, it retaliates to save itself. It slows down the growth of the baby as the energy that is spent in response to stress is the same energy that helps in its overall development.
            </p>
          </div>

          {/* Stay Away from Toxins */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Ban className="w-5 h-5 text-primary" />
              </div>
              Stay Away from Toxins
            </h4>
            <p className="text-gray-700 font-medium text-[15px] leading-loose">
              Refrain from the use of alcoholic beverages, cigarettes, and other similar substances. They are destructive to the physical and mental health of a mother and her baby.
            </p>
          </div>

          {/* Create a List of Positive Values */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              Create a List of Positive Values
            </h4>
            <p className="text-gray-700 font-medium text-[15px] leading-loose">
              Think and revise all the positive values that you wish to inculcate in your baby. Values such as compassion, kindness, and truthfulness that contribute to your child&apos;s strong character can be instilled in them even before they are born.
            </p>
          </div>

          {/* Participate in Activities that Make you Happy */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              Participate in Activities that Make you Happy
            </h4>
            <p className="text-gray-700 font-medium text-[15px] leading-loose">
              Stay away from things that make you angry and feel bad. To do so, engross yourself in activities of your interest, such as painting, domestic chores, listening to music, talking to friends, pottery, gardening, etc.
            </p>
          </div>

          {/* Read Good Books */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              Read Good Books
            </h4>
            <p className="text-gray-700 font-medium text-[15px] leading-loose">
              Read books that are uplifting, such as religious books, autobiographies of great leaders, or comic novels that make you laugh. They will keep you emotionally and mentally blissful.
            </p>
          </div>

        </div>

        {/* Sticky Sidebar Image */}
        <div className="col-span-1 xl:col-span-4 hidden xl:block">
          <div className="sticky top-32 space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1518609571773-39b7d303a87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Mother reading to baby"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Call to action mini card */}
            <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
              <h5 className="font-bold text-gray-900 text-lg mb-3">Begin your journey</h5>
              <p className="text-gray-600 font-medium text-sm mb-6">Embrace the ancient wisdom of Garbh Sanskar for a happy and positive pregnancy.</p>
              <button 
                onClick={() => openModal('Garbha Sanskar Inquiry')}
                className="w-full bg-white text-primary font-bold py-3 rounded-xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
