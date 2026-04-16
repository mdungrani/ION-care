import { servicesData } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MaternityContent from "@/components/services/MaternityContent";
import GarbhaSanskarContent from "@/components/services/GarbhaSanskarContent";
import ElderlyCareContent from "@/components/services/ElderlyCareContent";
import DietNutritionContent from "@/components/services/DietNutritionContent";
import NursingCareContent from "@/components/services/NursingCareContent";
import PhysiotherapyContent from "@/components/services/PhysiotherapyContent";
import HealthCheckupsContent from "@/components/services/HealthCheckupsContent";
import GeneralIllnessContent from "@/components/services/GeneralIllnessContent";
import ServiceGlobalCTA from "@/components/services/ServiceGlobalCTA";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.id === slug);
  
  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 pt-12 pb-24 font-sans text-gray-900">
        <div className="container mx-auto px-4 max-w-7xl">
          
          <Link href="/#services" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-bold mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Services
          </Link>
          
          <div className="text-center relative group pb-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-0 transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="w-28 h-28 bg-white shadow-sm border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-10 group-hover:scale-105 transition-transform duration-500">
                <Icon className="w-14 h-14 text-primary" />
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8 tracking-tight">
                {service.title}
              </h1>
              
              {slug === 'maternity-baby-support' ? (
                <MaternityContent />
              ) : slug === 'garbha-sanskar' ? (
                <GarbhaSanskarContent />
              ) : slug === 'elderly-care' ? (
                <ElderlyCareContent />
              ) : slug === 'diet-nutrition' ? (
                <DietNutritionContent />
              ) : slug === 'nursing-care' ? (
                <NursingCareContent />
              ) : slug === 'physiotherapy' ? (
                <PhysiotherapyContent />
              ) : slug === 'health-checkups' ? (
                <HealthCheckupsContent />
              ) : slug === 'general-illness' ? (
                <GeneralIllnessContent />
              ) : (
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-12 font-medium max-w-2xl mx-auto">
                  {service.desc}
                </p>
              )}
              
              <ServiceGlobalCTA title={service.title} />
            </div>
            
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
