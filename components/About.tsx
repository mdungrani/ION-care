import Image from "next/image";
import { ArrowRight, Activity, Heart, Stethoscope, ShieldCheck } from "lucide-react";

export default function About() {
  const highlights = [
    { text: "Advanced Technology", icon: Activity },
    { text: "Expert Specialists", icon: Stethoscope },
    { text: "Patient-First Care", icon: Heart },
    { text: "24/7 Emergency", icon: ShieldCheck }
  ];

  return (
    <section className="py-32 bg-white relative z-10 overflow-hidden" id="about">

      {/* Decorative background shape */}
      <div className="absolute top-0 right-1/2 w-[800px] h-[800px] bg-accent-light/30 rounded-full blur-3xl -translate-y-1/3 -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column: Image with Overlapping Elements */}
          <div className="relative order-2 lg:order-1">
            <div className="relative h-[550px] md:h-[650px] w-[95%] md:w-[85%] rounded-[2rem] overflow-hidden shadow-2xl z-10 border border-gray-100">
              <Image
                src="/random_doctor.jpg"
                alt="Our Expert Doctors"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Experience Box */}
            <div className="absolute bottom-12 right-0 md:-right-6 bg-white p-8 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] z-20 max-w-xs border border-gray-50 flex items-center gap-6 animate-fade-in-up animation-delay-400">
              <div className="text-accent font-black text-6xl md:text-7xl leading-none">
                5<span className="text-4xl text-primary">+</span>
              </div>
              <div className="text-gray-700 font-bold leading-tight text-lg">
                Years of <br /> Medical Excellence
              </div>
            </div>

            {/* Decorative Dot Grid */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc0JyBoZWlnaHQ9JzQnPjxyZWN0IHdpZHRoPSc0JyBoZWlnaHQ9JzQnIGZpbGw9JyNmZmYnLz48cmVjdCB3aWR0aD0nMScgaGVpZ2h0PScxJyBmaWxsPSdibGFjaycvPjwvc3ZnPg==')] opacity-40 z-0"></div>
          </div>

          {/* Right Column: Text & Features */}
          <div className="flex flex-col justify-center relative z-10 order-1 lg:order-2">
            <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
              About ION Care
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-[1.15] tracking-tight">
              A legacy of excellence in patient care.
            </h3>
            <p className="text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-medium">
              We are committed to providing comprehensive, compassionate healthcare. By combining state-of-the-art facilities with a deeply personalized approach, we treat the whole person, not just the symptoms.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 mb-14">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/50 text-primary shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="pt-3.5 font-bold text-gray-900 text-lg leading-tight">
                      {item.text}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="pt-10 border-t border-gray-100">
              <a href="#services" className="inline-flex items-center gap-3 text-white bg-gray-900 px-8 py-5 rounded-2xl font-bold hover:bg-primary transition-all group text-lg w-max shadow-xl hover:shadow-primary/30 hover:-translate-y-1">
                Explore our services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
