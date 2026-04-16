import Image from "next/image";
import { Stethoscope } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white relative z-10 overflow-hidden" id="why">
      
      {/* Decorative background shape - mirroring About.tsx */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Text & Features (Reversing the layout for a zig-zag read pattern) */}
          <div className="flex flex-col justify-center relative z-10 order-2 lg:order-1">
            <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center gap-3 animate-fade-in-up">
              <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
              Why ION Care?
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12 leading-[1.15] tracking-tight animate-fade-in-up animation-delay-200">
              Seamless healthcare,<br />at your comfort.
            </h3>
            
            <div className="flex flex-col gap-10 animate-fade-in-up animation-delay-400">
               {/* Point 1 */}
               <div className="relative group">
                 <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gray-100 rounded-full hidden sm:block overflow-hidden">
                   <div className="w-full h-1/2 bg-primary group-hover:h-full transition-all duration-700"></div>
                 </div>
                 <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                   Because as doctors, we know over that <strong className="text-gray-900 font-bold">&quot;each and every patient craves for home&apos;s comfort on their hospital bed.&quot;</strong> Often one faces issues of time, convenience to go to the doctor, roaming different places for investigations.
                 </p>
               </div>

               {/* Point 2 */}
               <div className="relative group">
                 <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gray-100 rounded-full hidden sm:block overflow-hidden">
                    <div className="w-full h-0 bg-accent group-hover:h-full transition-all duration-700 mt-auto origin-bottom"></div>
                 </div>
                 <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                   ION care provides seamless & comprehensive health care service at the comfort of your home at <strong className="text-gray-900 font-bold">no added cost</strong>. As proper rest, meals and a comfortable environment are vital for faster recovery. 
                   <span className="block mt-4 text-primary font-black text-xl italic group-hover:text-accent transition-colors">
                     Get well soon with ION care!
                   </span>
                 </p>
               </div>
            </div>
          </div>

          {/* Right Column: Image with Overlapping Elements (matches About.tsx structure perfectly) */}
          <div className="relative order-1 lg:order-2">
            <div className="relative h-[450px] md:h-[550px] w-full rounded-[2.5rem] overflow-hidden z-10 border border-blue-50 bg-gradient-to-tr from-blue-50/50 to-white shadow-xl flex items-center justify-center p-8 group">
               {/* Animated background glow */}
               <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               
               <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-700">
                 <Image 
                   src="/why_choose_us.png" 
                   alt="Virtual Care Convenience" 
                   fill 
                   className="object-contain drop-shadow-xl saturate-110" 
                 />
               </div>
            </div>

            {/* Floating Highlight Box - identically styled to the 'About.tsx' 5+ Years box */}
            <div className="absolute -bottom-6 -left-4 md:-left-10 bg-white px-8 py-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] z-20 border border-gray-100 flex items-center gap-5 animate-fade-in-up animation-delay-400 group hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-primary group-hover:bg-accent transition-colors duration-500 rounded-full flex items-center justify-center text-white shrink-0 shadow-inner">
                <Stethoscope className="w-7 h-7" />
              </div>
              <div className="text-gray-800 font-extrabold leading-tight text-lg">
                Healthcare at<br /><span className="text-primary group-hover:text-accent transition-colors duration-500">your doorstep</span>
              </div>
            </div>
            
            {/* Decorative Dot Grid */}
            <div className="absolute -top-10 -right-6 w-40 h-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc0JyBoZWlnaHQ9JzQnPjxyZWN0IHdpZHRoPSc0JyBoZWlnaHQ9JzQnIGZpbGw9JyNmZmYnLz48cmVjdCB3aWR0aD0nMScgaGVpZ2h0PScxJyBmaWxsPSdibGFjaycvPjwvc3ZnPg==')] opacity-30 z-0"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
