import { Play, Stethoscope, PlusCircle, HeartPulse, Activity, Baby, BookHeart, ShieldCheck, Moon, Heart } from "lucide-react";

export default function MaternityContent() {
  return (
    <div className="text-left w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-8 mb-20 animate-fade-in-up">
      
      {/* Hero-like Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
        <div className="col-span-1 lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          
          <div className="relative z-10">
            <p className="text-gray-800 font-medium leading-relaxed mb-6 text-[17px]">
              <span className="text-4xl text-primary font-serif font-bold leading-none mr-2">&quot;</span>
              The weeks following birth are a critical period for a woman and her infant, setting the stage for long-term health and well-being. To optimise the health of women and infants, postpartum care should become an ongoing process, rather than a single encounter, with services and support tailored to each woman&apos;s individual needs.
            </p>
            <p className="text-gray-600 font-medium leading-relaxed mb-8">
              Association of og recommends that all women have contact with their obstetrician-gynaecologists or other obstetric care providers within the first 3 weeks postpartum. This initial assessment should be followed up with ongoing care as needed, concluding with a comprehensive postpartum visit no later than 12 weeks after birth.&quot;
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 relative z-10 mt-auto">
            <p className="text-gray-900 font-bold mb-5 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              The comprehensive postpartum visit should include a full assessment of physical, social, and psychological well-being, including the following domains:
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
              {[
                "mood and emotional well-being", "infant care and feeding", "sexuality",
                "contraception and birth spacing", "sleep and fatigue", "physical recovery from birth",
                "chronic disease management", "health maintenance"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-800 font-bold text-sm bg-white py-2.5 px-4 rounded-xl shadow-sm border border-gray-50 hover:border-primary/20 transition-colors">
                  <Play className="w-3.5 h-3.5 text-primary shrink-0 fill-primary" /> 
                  <span className="truncate" title={item}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 relative group overflow-hidden rounded-3xl shadow-sm min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Newborn baby feet with parent" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-stretch">
        <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm flex items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <p className="text-gray-700 font-medium leading-relaxed text-[17px] relative z-10">
              Women with chronic medical conditions such as hypertensive disorders, obesity, diabetes, thyroid disorders, renal disease, and mood disorders should be counselled regarding the importance of timely follow-up with their obstetrician-gynaecologists or primary care providers for ongoing coordination of care.
            </p>
        </div>
        
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 lg:p-10 text-white shadow-lg relative overflow-hidden flex items-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-3xl -ml-24 -mb-24"></div>
          <p className="font-bold text-xl lg:text-2xl leading-relaxed relative z-10 text-white">
            ION CARE PROVIDES HEALTH CARE PROVIDER AND HEALTH ATTENDANT who will be designated to take this primary responsibility for her ongoing care &amp; counselling in the comfort of home. This will enable all women to recover from birth and nurture their infants.
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-12 mb-20 relative overflow-hidden shadow-sm flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <p className="text-gray-700 font-medium leading-relaxed text-[17px] relative z-10">
            To better meet the needs of women in the postpartum period, we provide postpartum care that would include an initial assessment, either in person or by phone, within the first 3 weeks postpartum to address acute postpartum issues. Following this with ongoing care as needed, concluding with a comprehensive well-woman visit no later than 12 weeks after birth .Ion care with help of gynaecologists have designed this tailored approach called fourth trimester care for mothers . After providing with comprehensive women centred care after childbirth we enable women to optimise her long term health and wellbeing with Well woman care
          </p>
        </div>
        <div className="w-full md:w-1/3 shrink-0 rounded-2xl overflow-hidden shadow-md h-[250px]">
          <img 
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Healthcare professionals" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ION Postpartum Care Team Section */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-2">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          Ion postpartum care team
        </h3>
        <p className="text-gray-500 font-medium ml-16">Meet the dedicated specialists assisting you throughout your postpartum journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
        {/* Team Cards */}
        <div className="bg-white border border-gray-100 shadow-sm p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors">
            <HeartPulse className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-bold text-xl text-gray-900 mb-3">Home visitor health attendant</h4>
          <p className="text-gray-600 font-medium text-[15px] leading-relaxed">provide home visit services to meet specific needs of mother -infant after discharge from maternity care.</p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors">
            <Stethoscope className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-bold text-xl text-gray-900 mb-3">Gynecologist</h4>
          <p className="text-gray-600 font-medium text-[15px] leading-relaxed">Ensures patient&apos;s postpartum needs are addressed and comprehensive visit is completed,attend urgent call for acute concerns concerns during postnatal care,provide well woman care after comprehensive postpartum care.</p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors">
            <Activity className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-bold text-xl text-gray-900 mb-3">Physician</h4>
          <p className="text-gray-600 font-medium text-[15px] leading-relaxed">Co-manage chronic medical conditions eg hypertension,diabetes.</p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors">
            <PlusCircle className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-bold text-xl text-gray-900 mb-2">Speciality consultants</h4>
          <span className="block text-xs font-bold text-primary mb-3 uppercase tracking-wider bg-primary/5 inline-block px-2 py-1 rounded-md">(maternal-foetal medicine,internal medicine,psychiatrist )</span>
          <p className="text-gray-600 font-medium text-[15px] leading-relaxed">co-manage complex medical problems during postpartum period and provide pre pregnancy counselling for future pregnancies.</p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors">
            <Baby className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-bold text-xl text-gray-900 mb-3">Paediatrician/neonatologist</h4>
          <p className="text-gray-600 font-medium text-[15px] leading-relaxed">primary care provider for infant after discharge from maternity care</p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm p-8 rounded-3xl hover:border-primary/40 hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transition-colors">
            <BookHeart className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-bold text-xl text-gray-900 mb-3">Certified counsellors and educators</h4>
          <p className="text-gray-600 font-medium text-[15px] leading-relaxed">provides educational guidance from garbhasanskar to wellwoman care</p>
        </div>
      </div>

      {/* Components of ION postpartum care */}
      <div className="mb-12">
        <h3 className="text-sm font-bold text-gray-900 tracking-wider uppercase bg-gray-100 inline-block px-4 py-2 rounded-lg">
          Components of ion postpartum care includes.
        </h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-14">
        <div className="col-span-1 xl:col-span-8 space-y-8">
          
          {/* Mood and emotional well-being */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <HeartPulse className="w-5 h-5 text-primary" />
              </div>
              Mood and emotional well-being
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Screen for postpartum depression and anxiety.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Provide guidance regarding local resources for mentoring and support.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Screen for tobacco use; counsel regarding relapse risk in postpartum period.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Screen for substance use disorder and refer as indicated.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Follow-up on preexisting mental health disorders, refer for or confirm attendance at mental health-related appointments, and titrate medications as appropriate for the postpartum period.</li>
            </ul>
          </div>

          {/* Infant care and feeding */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Baby className="w-5 h-5 text-primary" />
              </div>
              Infant care and feeding
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]">
                <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> 
                <div className="w-full">
                  Assess comfort and confidence with caring for newborn, including.
                  <ul className="list-disc pl-6 mt-3 space-y-2 text-[14px] text-gray-600 bg-gray-50 p-4 rounded-2xl">
                    <li>Feeding method.</li>
                    <li>child care strategy if returning to work or school.</li>
                    <li>ensuring infant has a paediatric medical home.</li>
                    <li>ensuring that all caregivers are immunised.</li>
                  </ul>
                </div>
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]">
                <Play className="w-4 h-4 text-accent shrink-0 fill-current mt-1" /> 
                <div className="w-full">
                  Assess comfort and confidence with breastfeeding, including.
                  <ul className="list-disc pl-6 mt-3 space-y-2 text-[14px] text-gray-600 bg-gray-50 p-4 rounded-2xl">
                    <li>Breastfeeding-associated pain.</li>
                    <li>Guidance on logistics of and legal rights to milk expression if returning to work or school.</li>
                    <li>Guidance regarding return to fertility while lactating; pregnancy is unlikely if menses have not returned, infant is less than 6 months old, and infant is fully or nearly fully breastfeeding with no interval of more than 4-6 hours between breastfeeding sessions.</li>
                    <li>Review theoretical concerns regarding hormonal contraception and breastfeeding, within the context of each woman&apos;s desire to breastfeed and her risk of unplanned pregnancy.</li>
                  </ul>
                </div>
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Assess material needs, such as stable housing, utilities, food, and diapers, with referral to resources as needed.</li>
            </ul>
          </div>

          {/* Sexuality, contraception, and birth spacing */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              Sexuality, contraception, and birth spacing
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Review theoretical concerns regarding hormonal contraception and breastfeeding, within the context of each woman&apos;s desire to breastfeed and her risk of unplanned pregnancy.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Assess desire for future pregnancies and reproductive life plan.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Explain the rationale for avoiding an interpregnancy interval of less than 6 months and discuss the risks and benefits of repeat pregnancy sooner than 18 months.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Review recommendations for prevention of recurrent pregnancy complications to reduce risk of recurrent preterm birth, or aspirin to reduce risk of preeclampsia.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Select a contraceptive method that reflects patient&apos;s stated needs and preferences.</li>
            </ul>
          </div>

          {/* Sleep and fatigue */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Moon className="w-5 h-5 text-primary" />
              </div>
              Sleep and fatigue
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Discuss coping options for fatigue and sleep disruption.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Engage family and friends in assisting with care responsibilities.</li>
            </ul>
          </div>

          {/* Physical recovery from birth */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              Physical recovery from birth
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Assess presence of perineal or caesarean incision pain; provide guidance regarding normal versus prolonged recovery.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Assess for presence of urinary and faecal continence, with referral to physical therapy or urogynecology as indicated.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Provide actionable guidance regarding resumption of physical activity and attainment of healthy weight.</li>
            </ul>
          </div>

          {/* Chronic disease management */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5 text-primary" />
              </div>
              Chronic disease management
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Discuss pregnancy complications, if any, and their implications for future childbearing and long-term maternal health, including ASCVD.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Perform glucose screening for women with GDM: a fasting plasma glucose test or 75 g, 2-hour oral glucose tolerance test.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Review medication selection and dose outside of pregnancy, including consideration of whether the patient is breastfeeding, using a reliable resource.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Refer for follow-up care with primary care or specialist health care providers, as indicated.</li>
            </ul>
          </div>

          {/* Health maintenance */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              Health maintenance
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Review vaccination history and provide indicated immunizations, including completing series initiated antepartum or postpartum.</li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px]"><Play className="w-4 h-4 text-accent shrink-0 fill-current mt-0.5" /> Perform well-woman screening, including Pap test and pelvic examination, as indicated.</li>
            </ul>
          </div>
          
        </div>

        {/* Sticky Sidebar Images */}
        <div className="col-span-1 xl:col-span-4 hidden xl:block">
          <div className="sticky top-32 space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Doctor with patient" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Mother bonding with baby" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
