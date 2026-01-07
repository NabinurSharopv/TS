import React from "react";

// Agar rasmlaringiz bo'lsa, bu yerda import qiling
// import visaLogo from "../assets/visa.png";
// import mcLogo from "../assets/mastercard.png";
// import tirsanLogo from "../assets/tirsan-logo.png";
// import qualityIcon from "../assets/quality.png"; // va hokazo...

const InfoSection = () => {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Yuqori qizil sarlavha */}
        <h2 className="text-[#CC3E44] text-2xl md:text-3xl font-bold text-center uppercase tracking-wider mb-12">
          Безопасность, комфорт, надежность!
        </h2>

        {/* Uchta asosiy karta */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          
          {/* 1-karta: Sertifikatlar */}
          <div className="bg-[#F8F9FA] p-8 rounded-lg">
            <div className="text-gray-500 text-sm leading-relaxed space-y-4">
              <p>
                Вся продукция изготовлена в соответствии с Директивой Европейского парламента и 
                Совета Европейского Союза 2007/46/EC от 5 сентября 2007 г.
              </p>
              <p>
                На всю продукцию, которая требует подтверждения безопасности использования на территории РФ 
                и Таможенного союза есть подтверждение соответствию требованиям технических регламентов: 
                <span className="text-gray-800 font-bold"> ТР ТС 018/2011 и ТР ТС 010/2011</span>
              </p>
            </div>
          </div>

          {/* 2-karta: To'lov turlari */}
          <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Варианты оплаты:</h3>
              <ul className="text-gray-500 text-sm space-y-2 mb-6">
                <li>- Оплата наличными</li>
                <li>- Для юридических лиц возможен безналичный расчёт с НДС, для ближнего зарубежья без НДС</li>
              </ul>
              <h4 className="text-sm font-bold text-gray-900 mb-4">Так же принимаем к оплате:</h4>
            </div>
            
            {/* To'lov logotiplari */}
            <div className="flex items-center gap-4">
              <div className="border border-gray-200 rounded p-2 h-10 w-16 flex items-center justify-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
              </div>
              <div className="border border-gray-200 rounded p-2 h-10 w-16 flex items-center justify-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
              </div>
            </div>
          </div>

          {/* 3-karta: Tirsan (Gradient) */}
          <div className="bg-gradient-to-br from-[#4A3C6B] to-[#5DB79A] p-8 rounded-lg text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold text-xl">
                T
              </div>
              <span className="text-3xl font-bold tracking-tighter italic">TIRSAN</span>
            </div>
            <p className="text-sm leading-relaxed opacity-90">
              Так же, наша компания является официальным представителем TIRSAN KARDAN (Тирсан Кардан) 
              на территории Нижегородской области. Продукция успешно присутствует на российском рынке свыше 9 лет.
            </p>
          </div>
        </div>

        {/* Pastki afzalliklar qatori */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Afzallik 1 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
               <img src="https://cdn-icons-png.flaticon.com/512/190/190411.png" alt="Quality" className="w-10 h-10" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 leading-tight">Гарантия качества</h4>
              <p className="text-gray-400 text-xs mt-1">Lorem ipsum dolor sit amet, consectetur</p>
            </div>
          </div>

          {/* Afzallik 2 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
               <img src="https://cdn-icons-png.flaticon.com/512/2830/2830305.png" alt="Delivery" className="w-10 h-10" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 leading-tight">Быстрая доставка</h4>
              <p className="text-gray-400 text-xs mt-1">Lorem ipsum dolor sit amet, consectetur</p>
            </div>
          </div>

          {/* Afzallik 3 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
               <img src="https://cdn-icons-png.flaticon.com/512/2454/2454282.png" alt="Prices" className="w-10 h-10" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 leading-tight">Конкурентные цены</h4>
              <p className="text-gray-400 text-xs mt-1">Lorem ipsum dolor sit amet, consectetur</p>
            </div>
          </div>

          {/* Afzallik 4 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
               <img src="https://cdn-icons-png.flaticon.com/512/1067/1067566.png" alt="Manager" className="w-10 h-10" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 leading-tight">Персональный менеджер</h4>
              <p className="text-gray-400 text-xs mt-1">Lorem ipsum dolor sit amet, consectetur</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InfoSection;