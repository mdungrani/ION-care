import { Mail, Phone } from "lucide-react";
import Image from "next/image";

const team = [
  { id: 1, name: "Dr. Nirav Sakariya", role: "Founder", degree: "MBBS, M.D.", initial: "NS", color: "from-blue-500 to-blue-700", text: "text-blue-600", image: "/Dr.Nirav.png" },
  { id: 2, name: "Dr. Yashraj Padia", role: "Co-Founder", degree: "M.B.B.S, F.I.D.M.", initial: "YP", color: "from-teal-500 to-teal-700", text: "text-teal-600", image: "/Dr.Yashraj.png" },
  { id: 3, name: "Dr. Nikunj Radadiya", role: "Technical Advisor", degree: "Resident Urosurgeon", initial: "NR", color: "from-purple-500 to-purple-700", text: "text-purple-600" },
  { id: 4, name: "Harsh Sonani", role: "Creative Head, R&D", degree: "B.E.", initial: "HS", color: "from-indigo-500 to-indigo-700", text: "text-indigo-600" },
];

export default function Doctors() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white relative z-10" id="doctors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
            Medical Leadership
            <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Meet the experts behind<br /> your care.
          </h3>
          <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed max-w-2xl">
            Our founding leadership and specialized advisors bring decades of experience, ensuring you receive world-class, uncompromising clinical care.
          </p>
        </div>
        
        {/* Clean Circular Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.id} className="group bg-white border border-gray-100 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center relative overflow-hidden">
              
              {/* Decorative hover background blob */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Small Circular Avatar */}
              <div className={`relative w-28 h-28 rounded-full overflow-hidden mb-6 shadow-md border-4 border-white z-10 group-hover:scale-110 transition-transform duration-500 ring-1 ring-gray-100`}>
                {member.image ? (
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover" 
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${member.color} flex items-center justify-center`}>
                    <span className="text-white font-black text-3xl tracking-tighter shadow-sm">
                      {member.initial}
                    </span>
                  </div>
                )}
              </div>
              
              {/* Text Info */}
              <div className="relative z-10 w-full mb-8">
                <h4 className="text-xl font-bold text-gray-900 tracking-tight mb-1 truncate">{member.name}</h4>
                <p className="text-gray-400 font-bold text-xs uppercase tracking-wider mb-3">{member.role}</p>
                <div className={`inline-flex px-3 py-1 rounded-full bg-gray-50 border border-gray-100 font-bold text-[11px] uppercase tracking-wider ${member.text}`}>
                  {member.degree}
                </div>
              </div>
              
              {/* Quick Actions */}
              <div className="flex w-full gap-3 mt-auto relative z-10">
                <button className="flex-1 py-3 bg-gray-50 hover:bg-primary hover:text-white transition-colors rounded-xl flex items-center justify-center group/btn shadow-sm relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"></div>
                  <Phone className="w-4 h-4 text-gray-500 group-hover/btn:text-white relative z-10 transition-colors" />
                </button>
                <button className="flex-1 py-3 bg-gray-50 hover:bg-primary-dark hover:text-white transition-colors rounded-xl flex items-center justify-center group/btn shadow-sm relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"></div>
                  <Mail className="w-4 h-4 text-gray-500 group-hover/btn:text-white relative z-10 transition-colors" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
