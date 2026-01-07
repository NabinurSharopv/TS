import React from "react";
// Rasmlar importi
import img9 from "../assets/img9.png"; 
import img10 from "../assets/img10.png"; 
import img11 from "../assets/img11.png"; 
import img12 from "../assets/img12.png"; 
import img13 from "../assets/img13.png"; 
import img14 from "../assets/img14.png"; 
import img15 from "../assets/img15.png"; 
import img16 from "../assets/img16.png"; 
import img17 from "../assets/img17.png"; 
import img18 from "../assets/img18.png"; 
import img19 from "../assets/img19.png"; 
import img20 from "../assets/img20.png"; 
import img21 from "../assets/img21.png"; 

// Kichik karta komponenti
const CategoryCard = ({ title, items, color, image, hasLink }) => {
  return (
    <div className="relative bg-[#F8F9FA] p-6 h-64 overflow-hidden group hover:shadow-2xl transition-all duration-300 border border-gray-100 rounded-sm flex flex-col justify-between">
      {/* Chap yon tarafdagi rangli chiziq */}
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${color} z-20`}></div>
      
      <div className="relative z-10">
        <h3 className="text-[17px] font-bold text-[#1a2b4b] mb-3 leading-tight uppercase">
          {title}
        </h3>
        {items && (
          <ul className="text-[13px] text-gray-500 space-y-1.5 max-w-[170px]">
            {items.map((item, idx) => (
              <li key={idx} className="hover:text-black transition-colors cursor-default">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="relative z-10">
        {hasLink && (
          <a href="#" className="flex items-center text-[15px] font-bold text-[#1a2b4b] hover:text-orange-600 transition-colors group/link">
            Перейти 
            <svg className="w-5 h-5 ml-2 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        )}
      </div>

      {/* Rasm - Tiniqlashtirilgan (opacity-100) va joylashtirilgan */}
      <div className="absolute bottom-0 right-0 w-40 h-40 z-0 opacity-100 group-hover:scale-110 transition-transform duration-500 pointer-events-none flex items-end justify-end">
        <img 
          src={image} 
          alt={title} 
          className="w-[90%] h-[90%] object-contain object-right-bottom filter contrast-110 brightness-95" 
        />
      </div>
    </div>
  );
};

const SparePartsCatalog = () => {
  // Ma'lumotlar ro'yxati
  const categories = [
    { title: "Двигатель", items: ["Картеры масляные", "Крышки клапанов", "Насосы масляные"], color: "bg-orange-500", hasLink: true, image: img9 },
    { title: "Система питания", color: "bg-orange-600", image: img10 },
    { title: "Система охлаждения", color: "bg-red-600", image: img11 },
    { title: "Сцепление", color: "bg-green-400", image: img12 },
    { title: "Коробка передач", color: "bg-green-600", image: img13 },
    { title: "Карданный вал", color: "bg-green-700", image: img14 },
    { title: "Мост передний и задний", color: "bg-red-400", image: img15 },
    { title: "Подвеска", color: "bg-red-500", image: img16 },
    { title: "Колеса и ступицы", color: "bg-red-700", image: img17 },
    { title: "Тормоза", color: "bg-sky-500", image: img18 },
    { title: "Рулевое управление", color: "bg-sky-400", image: img19 },
    { title: "Электро-оборудование", color: "bg-sky-600", image: img20 },
  ];

  return (
    <div className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Asosiy Grid - gap-6 orqali masofa ochildi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 12 ta asosiy karta */}
          {categories.map((cat, index) => (
            <CategoryCard key={index} {...cat} />
          ))}
          
          {/* 13-karta (Oto'plenie) */}
          <div className="lg:col-span-1">
            <CategoryCard 
              title="Отопление и вентиляция" 
              color="bg-blue-800" 
              image={img21} 
            />
          </div>

          {/* Katta Banner - 3 ta katakni egallaydi */}
          <div className="lg:col-span-3 relative bg-[#CC3E44] p-10 flex items-center justify-between overflow-hidden group cursor-pointer rounded-sm shadow-md">
            <div className="relative z-10">
              <h2 className="text-4xl font-extrabold text-white mb-6 uppercase tracking-tight max-w-sm leading-tight">
                Каталог <br /> запасных частей
              </h2>
              <button className="flex items-center bg-white text-[#CC3E44] px-8 py-3 font-bold uppercase text-sm hover:bg-gray-100 transition-colors shadow-lg">
                Перейти в каталог
                <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
            
            {/* Bannerdagi rasm */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-100 group-hover:scale-105 transition-transform duration-700 pointer-events-none flex items-center justify-end">
               <img 
                 src={img9} 
                 alt="Main Catalog" 
                 className="h-[110%] w-auto object-contain object-right filter contrast-110"
               />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SparePartsCatalog;