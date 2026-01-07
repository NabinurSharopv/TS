import img6 from "../assets/img6.png"
import img7 from "../assets/img7.png"
import img8 from "../assets/img8.png"

const Pej1 = () => {
  return (
   <div
  style={{ backgroundImage: `url(${img6})`} }
  className="w-355 h-128.75 m-auto mt-5 flex items-center justify-around p-7.5"
>
    <div>
  <h1 className=" font-semibold text-[64px] leading-[100%] tracking-[0%] text-white">Автозапчасти</h1>
  <br />
  <h1 className="w-[540px] h-[118px] font-semibold text-4xl leading-[100%] tracking-[5%] uppercase text-white">для автомобилей марок
ГАЗ, ВАЗ, КАМАЗ, ПАЗ и УАЗ</h1>
<button className="w-[200px] h-[60px] rounded-[5px] bg-[#C82132] text-white flex items-center justify-center gap-6"><p className="font-semibold text-lg leading-[100%] tracking-[5%] uppercase">перейти</p> <img src={img7} alt="" /> </button>
    </div>
<img src={img8} alt="" />
</div>
  )
}

export default Pej1

