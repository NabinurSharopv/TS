import React from "react";
// Rasmlar importi
import img23 from "../assets/img23.png";
import img24 from "../assets/img24.png";
import img25 from "../assets/img25.png";
import img26 from "../assets/img26.png"; // Bu yerda img25 yozilgan edi, to'g'irladim
import img27 from "../assets/img27.png";
import img28 from "../assets/img28.png"; // Asosiy yangilik rasmi
import img29 from "../assets/img29.png"; // Asosiy yangilik rasmi
import img30 from "../assets/img30.png"; // Asosiy yangilik rasmi

const NewsCard = ({ image, title, date }) => (
  <div className="flex flex-col group cursor-pointer">
    {/* Rasm konteyneri */}
    <div className="bg-[#E9EBEB] rounded-lg p-6 h-64 flex items-center justify-center overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
        // Agar rasm yuklanmasa xatoni oldini olish uchun
        onError={(e) => { e.target.src = "https://via.placeholder.com/300x200?text=Rasm+Topilmadi" }}
      />
    </div>
    
    {/* Sarlavha */}
    <h3 className="text-xl font-bold text-gray-900 mt-5 leading-tight min-h-[56px]">
      {title}
    </h3>
    
    {/* Pastki qism: Sana va Link */}
    <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
      <span className="text-gray-400 text-sm">{date}</span>
      <a href="#" className="flex items-center text-sm font-semibold text-gray-800 hover:text-[#CC3E44] transition-colors group/link">
        Подробнее 
        <svg className="w-5 h-5 ml-2 text-[#CC3E44] transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>
  </div>
);

const NewsSection = () => {
  const newsData = [
    {
      title: "Новинки амортизаторы",
      date: "24.06.2022",
      image: img28 // <--- img28 shu yerga qo'yildi
    },
    {
      title: "Ожидаемое поступление на склад – вакуумный усилитель тормозов",
      date: "24.06.2022",
      image: img29 // Agar bu uchun boshqa rasm (masalan img29) bo'lsa, o'shani qo'ying
    },
    {
      title: "Вновь на складе",
      date: "24.06.2022",
      image: img30 // Bu yerga ham kerakli rasmni qo'yishingiz mumkin
    }
  ];

  return (
    <section className="relative w-full bg-[#F8F9FA] py-20 overflow-hidden">
      
      {/* Fondagi tishli g'ildirak (Gear background) */}
      <div className="absolute right-[-10%] top-[-10%] opacity-5 pointer-events-none select-none">
        <svg width="800" height="800" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400">
            <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
            <path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.466-5.704 7.697-10.674 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Yuqoridagi mashinalar qatori */}
        <div className="flex flex-wrap justify-between items-end gap-4 mb-16 opacity-90">
          <img src={img23} alt="Truck" className="h-16 w-auto object-contain" />
          <img src={img24} alt="Bus" className="h-16 w-auto object-contain" />
          <img src={img25} alt="Van" className="h-16 w-auto object-contain" />
          <img src={img26} alt="SUV" className="h-16 w-auto object-contain" />
          <img src={img27} alt="Car" className="h-16 w-auto object-contain" />
        </div>

        {/* Bo'lim sarlavhasi */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Новости</h2>
          <p className="text-gray-500 max-w-2xl leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt lorem placerat molestie arcu placerat.
          </p>
        </div>

        {/* Yangiliklar Grid'i */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {newsData.map((news, index) => (
            <NewsCard key={index} {...news} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;