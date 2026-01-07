import img1 from "../assets/img1.png"
import img2 from "../assets/img2.png"
import img3 from "../assets/img3.png"
import img4 from "../assets/img4.png"
import img5 from "../assets/img5.png"
const Nav = () => {
  return (
    <>
      <nav className="flex justify-center ">
        <div className="flex items-center gap-6 ml-14 mt-1">
         <img src={img1} alt="" />
         <div  className="flex flex-col gap-9 mt-9">
          <p className="w-49.5 h-9.5 font-normal text-[13px] leading-[100%] tracking-[3%] uppercase">
            Продажа запасных частей
            ГАЗ, ВАЗ, ПАЗ, УАЗ, КАМАЗ 
           </p>
           <div className="w-[200px] h-[60px] rounded-[5px] border-4 border-[#C82132] flex items-center justify-center gap-8">
             <img src={img2} alt="" />
             <h1 className="font-semibold text-lg leading-[100%] tracking-[5%] uppercase">Каталог</h1>
           </div>
         </div>
        </div>
        <div>
          <div className="w-[1000px] h-[108px]  rounded-bl-[15px] ml-17 bg-[#96fff8] flex items-center justify-around">
 <div className="flex items-center gap-3 ">
  <img src={img3} alt="" />
  <div>
    <p className="texi-1 text-[14px]">Отдел продаж:</p>
    <h1 className="font-bold">7 (831) 418-58-57</h1>
    <h1 className="font-bold">7 (831) 418-58-56</h1>
  </div>
 </div>
 <div className="flex items-center gap-3 ">
  <img src={img4} alt="" />
  <div>
    <p className="texi-1 text-[14px]">Время работы:</p>
    <h1 className="font-bold">8:30 - 16:30</h1>
    <h1 className="font-bold">сб,вс - выходной</h1>
  </div>
 </div>
 <div className="flex items-center gap-3 ">
  <img src={img5} alt="" />
  <div>
    <p className="texi-1 text-[14px]">Адрес:</p>
    <h1 className="font-bold">г. Нижний Новгород Чаадаева 1у\1</h1>
    <p>--------------------</p>
  </div>
 </div>
          </div>
          <ul className="flex items-center justify-center gap-19 mt-8">
            <li className="w-[878] h-[33] font-semibold text-lg leading-[100%] tracking-[5%] uppercase">Главная</li>
            <li className="w-[878] h-[33] font-semibold text-lg leading-[100%] tracking-[5%] uppercase">о компании</li>
            <li className="w-[878] h-[33] font-semibold text-lg leading-[100%] tracking-[5%] uppercase">партнерам</li>
            <li className="w-[878] h-[33] font-semibold text-lg leading-[100%] tracking-[5%] uppercase">новости</li>
            <li className="w-[878] h-[33] font-semibold text-lg leading-[100%] tracking-[5%] uppercase">контакты</li>
          </ul>
        </div>
      </nav>
    </>
  )
}

export default Nav