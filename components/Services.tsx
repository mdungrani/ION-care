import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { servicesData } from "@/lib/data";

export default function Services() {
  return (
    <section className="py-32 bg-gray-50 relative z-10" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
              Clinical Departments
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Comprehensive Medical Services
            </h3>
          </div>
          <Link href="#contact" className="inline-flex items-center gap-2 text-white bg-gray-900 px-7 py-4 rounded-xl font-bold hover:bg-primary transition-all group shadow-md hover:shadow-primary/30 hover:-translate-y-0.5 whitespace-nowrap">
            View all departments <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        {/* Architectural 1px grid using gap and background color */}
        <div className="bg-gray-200 border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-gray-200">
            {servicesData.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="bg-white p-8 hover:bg-slate-50 transition-colors duration-300 group flex flex-col relative overflow-hidden">
                  
                  {/* Subtle top border highlight on hover */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out z-10"></div>
                  
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/5 transition-colors duration-300 border border-blue-100/50">
                    <Icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  
                  <h4 className="text-xl font-bold text-gray-900 mb-3 tracking-tight relative z-10">{service.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed mb-10 flex-grow font-medium relative z-10">
                    {service.desc}
                  </p>
                  
                  <Link 
                    href={`/services/${service.id}`} 
                    className="font-bold text-primary group-hover:text-primary-dark flex items-center gap-3 text-sm w-max relative z-10 transition-colors"
                  >
                    Learn More 
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 border border-blue-100/50 group-hover:border-primary">
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
