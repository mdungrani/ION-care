"use client";

import { Play, Leaf, Droplets, Flame, Apple } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";

export default function DietNutritionContent() {
  const { openModal } = useModal();
  return (
    <div className="text-left w-full max-w-[1200px] mx-auto px-4 xl:px-0 mt-8 mb-20 animate-fade-in-up">
      
      {/* Hero Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
        <div className="col-span-1 lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-5">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Fundamentals of a Healthy Diet</h3>
            <p className="flex gap-3 text-gray-800 font-medium leading-relaxed text-[16px]">
              <Play className="w-3.5 h-3.5 text-accent shrink-0 fill-current mt-1.5" /> 
              <span>Consuming a healthy diet throughout the life-course helps to prevent malnutrition in all its forms as well as a range of noncommunicable diseases (NCDs) like diabetes,hypertension,heart disease,stroke,dyslipidemia,gout.</span>
            </p>
            <p className="flex gap-3 text-gray-800 font-medium leading-relaxed text-[16px]">
              <Play className="w-3.5 h-3.5 text-accent shrink-0 fill-current mt-1.5" /> 
              <span>However, increased production of processed foods, rapid urbanisation and changing lifestyles have led to a shift in dietary patterns. People are now consuming more foods high in energy, fats, free sugars and salt/sodium, and many people do not eat enough fruit, vegetables and other dietary fibre such as whole grains.</span>
            </p>
            <p className="flex gap-3 text-gray-800 font-medium leading-relaxed text-[16px]">
              <Play className="w-3.5 h-3.5 text-accent shrink-0 fill-current mt-1.5" /> 
              <span>The exact make-up of a diversified, balanced and healthy diet will vary depending on individual characteristics (e.g. age, gender, lifestyle and degree of physical activity), cultural context, locally available foods and dietary customs. However, the basic principles of what constitutes a healthy diet remain the same.</span>
            </p>
            <p className="flex gap-3 text-gray-800 font-medium leading-relaxed text-[16px]">
              <Play className="w-3.5 h-3.5 text-accent shrink-0 fill-current mt-1.5" /> 
              <span>Nutrition is how food affects the health of the body. Food is essential—it provides vital nutrients for survival, and helps the body function and stay healthy. Food is composed of macronutrients including protein, carbohydrate and fat that not only offer calories to fuel the body and give it energy but play specific roles in maintaining health. Food also supplies micronutrients (vitamins and minerals) and phytochemicals that don&apos;t provide calories but serve a variety of critical functions to ensure the body operates optimally.</span>
            </p>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 relative group overflow-hidden rounded-3xl shadow-sm min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1494390248081-4e521a5940db?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Healthy fresh balanced food" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
        </div>
      </div>

      {/* Services Banner */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 lg:p-12 text-white shadow-lg relative overflow-hidden flex items-center mb-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
        <div className="relative z-10 flex flex-col items-center text-center space-y-6 w-full max-w-4xl mx-auto">
          <p className="font-bold text-xl lg:text-2xl leading-relaxed text-white">
            <Leaf className="w-8 h-8 mx-auto mb-4 text-accent-light" />
            Ion care helps you connect with expert &amp; recognized dietitians &amp; nutritionists.
          </p>
          <div className="w-32 h-[2px] bg-white/20"></div>
          <p className="font-bold text-lg leading-relaxed text-blue-50">
            They will provide you with personalised diet plans to maintain optimum health as well as nutrition advice for specific disease or illness like diabetes, thyroid, pcod etc.
          </p>
        </div>
      </div>

      {/* Practical Advice Section */}
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 flex items-center gap-4 mb-2">
          <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
          Some of the practical advice by our nutritionists on maintaining a healthy diet.
        </h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-14">
        <div className="col-span-1 xl:col-span-8 space-y-12">
          
          {/* Fruit and vegetables */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/30 group">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                <Apple className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              Fruit and vegetables.
            </h4>
            <p className="flex gap-4 text-gray-800 font-medium text-[15px] mb-8">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span>
              Eating at least 400 g, or five portions, of fruit and vegetables per day reduces the risk of NCDs and helps to ensure an adequate daily intake of dietary fibre.
            </p>
            
            <h5 className="font-bold text-primary mb-4">Fruit and vegetable intake can be improved by :</h5>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Always including vegetables in meals.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Eating fresh fruit and raw vegetables as snacks.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Eating fresh fruit and vegetables that are in season.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Eating a variety of fruit and vegetables.
              </li>
            </ul>
          </div>

          {/* Fats */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/30 group">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                <Flame className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              Fats
            </h4>
            <p className="text-gray-800 font-medium text-[15px] mb-6 leading-relaxed">
              Reducing the amount of total fat intake to less than 30% of total energy intake helps to prevent unhealthy weight gain in the adult population . Also, the risk of developing NCDs is lowered by:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Reducing saturated fats to less than 10% of total energy intake.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Reducing trans-fats to less than 1% of total energy intake.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> replacing both saturated fats and trans-fats with unsaturated fats in particular, with polyunsaturated fats.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> replacing both saturated fats and trans-fats with unsaturated fats in particular, with polyunsaturated fats.
              </li>
            </ul>

            <h5 className="font-bold text-primary mb-4">Fat intake, especially saturated fat and industrially-produced trans-fat intake, can be reduced by:</h5>
            <ul className="space-y-4">
               <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> steaming or boiling instead of frying when cooking.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> replacing butter, lard and ghee with oils rich in polyunsaturated fats, such as soybean, canola (rapeseed), corn, safflower and sunflower oils.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> eating reduced-fat dairy foods and lean meats, or trimming visible fat from meat.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> limiting the consumption of baked and fried foods, and pre-packaged snacks and foods (e.g. doughnuts, cakes, pies, cookies, biscuits and wafers) that contain industrially-produced trans-fats.
              </li>
            </ul>
          </div>

          {/* Salt, sodium and potassium */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/30 group">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                <Droplets className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              Salt, sodium and potassium
            </h4>
            <p className="text-gray-800 font-medium text-[15px] mb-4 leading-relaxed">
              Most people consume too much sodium through salt (corresponding to consuming an average of 9–12 g of salt per day) and not enough potassium (less than 3.5 g). High sodium intake and insufficient potassium intake contribute to high blood pressure, which in turn increases the risk of heart disease and stroke.
            </p>
            <p className="text-gray-800 font-medium text-[15px] mb-4 leading-relaxed">
              Reducing salt intake to the recommended level of less than 5 g per day could prevent 1.7 million deaths each year.
            </p>
            <p className="text-gray-800 font-medium text-[15px] mb-8 leading-relaxed">
              People are often unaware of the amount of salt they consume. In many countries, most salt comes from processed foods (e.g. ready meals; processed meats such as bacon, ham and salami; cheese; and salty snacks) or from foods consumed frequently in large amounts (e.g. bread). Salt is also added to foods during cooking (e.g. bouillon, stock cubes, soy sauce and fish sauce) or at the point of consumption (e.g. table salt).
            </p>
            
            <h5 className="font-bold text-primary mb-4">Salt intake can be reduced by:</h5>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Limiting the amount of salt and high-sodium condiments (e.g. soy sauce, fish sauce ) when cooking and preparing foods.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Not having salt or high-sodium sauces on the table.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Limiting the consumption of salty snacks.
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> choosing products with lower sodium content.
              </li>
            </ul>

            <p className="text-gray-800 font-medium text-[15px] mb-4 leading-relaxed bg-gray-50 border-l-4 border-l-accent p-4 rounded-xl">
              Some food manufacturers are reformulating recipes to reduce the sodium content of their products, and people should be encouraged to check nutrition labels to see how much sodium is in a product before purchasing or consuming it.
            </p>
            <p className="text-gray-800 font-medium text-[15px] leading-relaxed bg-gray-50 border-l-4 border-l-primary p-4 rounded-xl">
              Potassium can mitigate the negative effects of elevated sodium consumption on blood pressure. Intake of potassium can be increased by consuming fresh fruit and vegetables.
            </p>
          </div>

          {/* Sugars */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/30 group">
            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-4 border-b border-gray-50 pb-4">
               <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                <Leaf className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              Sugars
            </h4>
            <p className="text-gray-800 font-medium text-[15px] mb-4 leading-relaxed">
              In both adults and children, the intake of free sugars should be reduced to less than 10% of total energy intake . A reduction to less than 5% of total energy intake would provide additional health benefits.
            </p>
            <p className="text-gray-800 font-medium text-[15px] mb-8 leading-relaxed">
              Consuming free sugars increases the risk of dental caries (tooth decay). Excess calories from foods and drinks high in free sugars also contribute to unhealthy weight gain, which can lead to overweight and obesity. Recent evidence also shows that free sugars influence blood pressure and serum lipids, and suggests that a reduction in free sugars intake reduces risk factors for cardiovascular diseases.
            </p>
            
            <h5 className="font-bold text-primary mb-4">Sugars intake can be reduced by:</h5>
            <ul className="space-y-4">
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2 bg-gray-50 p-4 rounded-2xl">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Limiting the consumption of foods and drinks containing high amounts of sugars, such as sugary snacks, candies and sugar-sweetened beverages (i.e. all types of beverages containing free sugars – these include carbonated or non-carbonated soft drinks, fruit or vegetable juices and drinks, liquid and powder concentrates, flavoured water, energy and sports drinks, ready-to-drink tea, ready-to-drink coffee and flavoured milk drinks.)
              </li>
              <li className="flex gap-4 text-gray-800 font-medium text-[15px] ml-2 leading-relaxed">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0 mt-2"></span> Eating fresh fruit and raw vegetables as snacks instead of sugary snacks.
              </li>
            </ul>
          </div>

        </div>

        {/* Sticky Sidebar Image */}
        <div className="col-span-1 xl:col-span-4 hidden xl:block">
          <div className="sticky top-32 space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Dietitian giving advice" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            {/* Call to action mini card */}
            <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
              <h5 className="font-bold text-gray-900 text-lg mb-3">Professional Guidance</h5>
              <p className="text-gray-600 font-medium text-sm mb-6">Our dietitians are available to build custom nutrition plans uniquely designed for your lifestyle.</p>
              <button 
                onClick={() => openModal('Diet & Nutrition Consultation')}
                className="w-full bg-white text-primary font-bold py-3 rounded-xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
              >
                Book a Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
