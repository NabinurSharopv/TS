import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#F1F1F5] pt-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Asosiy Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12">
          
          {/* 1-ustun: Logotip va PDF */}
          <div className="flex flex-col space-y-6">
            <div className="bg-[#CC3E44] w-48 p-4 flex items-center justify-center">
              {/* Bu yerga logotip rasmini qo'ying */}
              <span className="text-white text-3xl font-bold italic tracking-tighter">PRAVT</span>
            </div>
            <p className="text-[11px] text-gray-500 uppercase leading-tight font-medium">
              ПРОДАЖА ЗАПАСНЫХ ЧАСТЕЙ <br /> ГАЗ, ВАЗ, ПАЗ, УАЗ, КАМАЗ
            </p>
            
            {/* PDF Yuklab olish */}
            <div className="flex items-start gap-3">
              <svg className="w-8 h-8 text-[#CC3E44]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
              </svg>
              <div className="flex flex-col text-sm">
                <a href="#" className="text-blue-500 underline hover:text-blue-700">Скачать каталог</a>
                <a href="#" className="text-blue-500 underline hover:text-blue-700">Запросить прайс</a>
              </div>
            </div>

            {/* Ijtimoiy tarmoqlar */}
            <div className="flex gap-4">
              <a href="#" className="text-blue-400 hover:opacity-80">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M13.162 18.994c-6.09 0-10.301-4.174-10.301-10.301h2.956c0 4.49 1.977 6.39 3.542 6.786V8.693h2.783v3.874c1.701-.182 3.321-1.937 3.924-3.874h2.783a7.55 7.55 0 01-3.605 4.88c1.32.614 3.016 2.146 3.864 4.421h-3.048c-.661-2.064-2.315-3.655-4.06-3.834v3.849h-.838z"/></svg>
              </a>
              <a href="#" className="text-sky-500 hover:opacity-80">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
              </a>
            </div>
          </div>

          {/* 2-ustun: Navigatsiya */}
          <div className="flex flex-col space-y-4 text-sm text-gray-700">
            <a href="#" className="hover:text-[#CC3E44]">Каталог</a>
            <a href="#" className="hover:text-[#CC3E44]">О компании</a>
            <a href="#" className="hover:text-[#CC3E44]">Партнерам</a>
            <a href="#" className="hover:text-[#CC3E44]">Новости</a>
            <a href="#" className="hover:text-[#CC3E44]">Контакты</a>
          </div>

          {/* 3-ustun: Mahsulotlar 1 */}
          <div className="flex flex-col space-y-4 text-sm text-gray-700">
            <a href="#" className="hover:text-[#CC3E44]">Трансмиссия</a>
            <a href="#" className="hover:text-[#CC3E44]">Система охлаждения</a>
            <a href="#" className="hover:text-[#CC3E44]">Электрика</a>
            <a href="#" className="hover:text-[#CC3E44]">Система отопления</a>
            <a href="#" className="hover:text-[#CC3E44]">Амортизаторы</a>
          </div>

          {/* 4-ustun: Mahsulotlar 2 */}
          <div className="flex flex-col space-y-4 text-sm text-gray-700">
            <a href="#" className="hover:text-[#CC3E44]">Сцепление и тормозная система</a>
            <a href="#" className="hover:text-[#CC3E44]">Ролики, натяжители и приводные ремни</a>
            <a href="#" className="hover:text-[#CC3E44]">Ремкомплекты и рулевое управление</a>
            <a href="#" className="hover:text-[#CC3E44]">Двигатель и КПП</a>
          </div>

          {/* 5-ustun: Kontaktlar */}
          <div className="flex flex-col space-y-8">
            {/* Telefon */}
            <div className="flex gap-4">
              <svg className="w-6 h-6 text-[#CC3E44] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div>
                <p className="text-[10px] text-gray-400 uppercase">Отдел продаж:</p>
                <p className="text-gray-900 font-bold">7 (831) 418-58-57</p>
                <p className="text-gray-900 font-bold">7 (831) 418-58-56</p>
              </div>
            </div>

            {/* Ish vaqti */}
            <div className="flex gap-4">
              <svg className="w-6 h-6 text-[#CC3E44] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-[10px] text-gray-400 uppercase">Время работы:</p>
                <p className="text-gray-900 font-bold">8:30 - 16:30</p>
                <p className="text-[11px] text-gray-400">сб,вс - выходной</p>
              </div>
            </div>

            {/* Manzil */}
            <div className="flex gap-4">
              <svg className="w-6 h-6 text-[#CC3E44] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p className="text-[10px] text-gray-400 uppercase">Адрес:</p>
                <p className="text-gray-900 font-bold text-sm">г. Нижний Новгород Чаадаева 1у\1</p>
                <a href="#" className="text-blue-500 underline text-[11px]">Схема проезда</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pastki qora/kulrang chiziq */}
      <div className="w-full bg-[#E9EBEB] py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <span>© 2016 – 2022</span>
            <span className="text-[#CC3E44] font-bold">pravt</span>
            <span>Все права защищены</span>
          </div>
          
          <div className="text-sm text-gray-500 hover:text-gray-800 cursor-pointer">
            Политика безопасности
          </div>

          <div className="flex gap-3">
            <div className="bg-white px-3 py-1 rounded border border-gray-200">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            </div>
            <div className="bg-white px-3 py-1 rounded border border-gray-200">
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;