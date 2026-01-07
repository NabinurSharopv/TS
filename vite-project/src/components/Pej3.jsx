import React from "react";
// Kerakli rasmlarni import qiling
import warehouseImg from "../assets/img22.png"; // Ombor rasmi
import logoWhite from "../assets/img22.png"; // Oq rangli PRAVT logotipi

const AboutCompany = () => {
  return (
    <section className="w-full bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Chap taraf: Rasm va Logotip qismi */}
          <div className="relative">
            <div className="relative overflow-hidden">
              {/* Asosiy rasm */}
              <img 
                src={warehouseImg} 
                alt="Warehouse" 
                className="w-full h-auto object-cover"
              />
              
              {/* Qizil qutidagi Logotip (Rasm ustida) */}
              <div className="absolute top-0 left-0 bg-[#CC3E44] w-2/5 aspect-[4/3] flex items-center justify-center p-6">
                <img 
                  src={logoWhite} 
                  alt="PRAVT Logo" 
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Pastki slayder ko'rsatkichlari (Pagination) */}
            <div className="flex space-x-2 mt-6">
              <div className="h-1 w-10 bg-[#CC3E44]"></div> {/* Aktiv chiziq */}
              <div className="h-1 w-10 bg-[#E5E7EB]"></div>
              <div className="h-1 w-10 bg-[#E5E7EB]"></div>
              <div className="h-1 w-10 bg-[#E5E7EB]"></div>
              <div className="h-1 w-10 bg-[#E5E7EB]"></div>
            </div>
          </div>

          {/* O'ng taraf: Matnlar qismi */}
          <div className="flex flex-col">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 tracking-tight">
              О компании
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                На протяжении 6 лет компания «Автомастер» занимается поставками
                автозапчастей ГАЗ, УАЗ, ПАЗ, ВАЗ, Камаз. Мы специализируемся на
                продвижении своего бренда TM PRAVT – сертифицированная торговая
                марка российской компании. Наша география расширяется по всей
                России и ближнему зарубежью, мы стали узнаваемые.
              </p>
              
              <p>
                На сегодняшний день ассортимент нашей продукции более 600
                позиций. С каждым годом прогресс увеличения ассортимента
                составляет не менее чем на 35%. Производственные мощности,
                партнеры компании расположены на территории КНР.
              </p>
            </div>

            {/* Link - Batafsil */}
            <a 
              href="#" 
              className="group flex items-center mt-10 text-gray-900 font-semibold text-lg hover:text-[#CC3E44] transition-colors"
            >
              Подробнее
              <svg 
                className="w-6 h-6 ml-2 text-[#CC3E44] transform group-hover:translate-x-2 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M17 8l4 4m0 0l-4 4m4-4H3" 
                />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutCompany;