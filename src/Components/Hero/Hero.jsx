import { BsSearchHeart } from "react-icons/bs";
import { PiCoffeeFill } from "react-icons/pi";
import { RiDrinks2Fill } from "react-icons/ri";
import { MdLocalDrink } from "react-icons/md";
import { TbBottleFilled } from "react-icons/tb";
import { Link } from "react-router";

export default function Hero() {
  return (
    <>
        <div className="relative xl:static overflow-hidden xl:overflow-visible custom_background_color custom_background_shadow wrapper xl:mt-24 mt-10 h-[560px] rounded-2xl">
            {/* small screen */}
              <div className="xl:hidden flex flex-col gap-5 items-center mt-20">
                   <img src="images/visit1.png" className="pointer-events-none right-0 top-0 lg:w-[500px] md:w-[400px] w-full h-[300px] lg:h-[500px] md:h-[400px] w-full h-[300px] absolute opacity-20 object-cover "/>
                    <img src="images/visit1.png" className="pointer-events-none left-0 bottom-0 lg:w-[500px] md:w-[400px] w-full h-[300px] lg:h-[500px] md:h-[400px] w-full h-[300px] absolute opacity-20 object-cover "/>
                <span className="chelsea sm:text-5xl text-4xl font-medium">Fresh Drinks</span>
                <span className="chelsea sm:text-3xl text-2xl font-normal text-center">Made With Passion And Love</span>
                <div className="w-[70%] flex items-center relative">
                    <input type="text" placeholder="search here..." className="w-full bg-white border-2 border-amber-200 p-2 outline-none rounded-xl" />
                    <div className="absolute right-2">
                    <BsSearchHeart />
                    </div>
                </div>
                <div className="sm:mt-10 mt-8">
                  <ul className="flex flex-col sm:gap-5 gap-2.5">
                    <li className="flex items-center gap-1.5">
                      <Link to={'/page/category/coffee'} className="flex items-center gap-1.5">
                        <PiCoffeeFill />
                        <span>Coffee</span>
                      </Link>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Link to={'/page/category/smoothie'} className="flex items-center gap-1.5">
                        <MdLocalDrink />
                        <span>Smoothie</span>
                      </Link>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Link to={'/page/category/juice'} className="flex items-center gap-1.5">
                        < TbBottleFilled/>
                        <span>Juice</span>
                      </Link>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Link to={'/page/category/shake'} className="flex items-center gap-1.5">
                        <RiDrinks2Fill/>
                        <span>Shake</span>
                      </Link>
                    </li>
                    
                  </ul>
                </div>
              </div>
            {/* small screen */}

            {/* big screen */}
           <div className="xl:block hidden">
              <img src="/public/images/drinkscup.png" alt="drinks" className='xl:block pointer-events-none hidden w-[500px] h-[800px] object-cover custom_transform'/>
              <img src="/public/images/fruit1.png" alt="fruit" className='xl:block sm:hidden w-52 absolute top-0 left-[140px] animation-drop_f1 opacity-90' />
              <img src="/public/images/fruit2.png" alt="fruit" className='xl:block sm:hidden w-80 absolute top-0 left-[0px] animation-drop_f2 opacity-90' />
              <img src="/public/images/fruit3.png" alt="fruit" className='xl:block sm:hidden w-[400px] absolute top-0 left-[60%] animation-drop_f3 opacity-90' />
              <img src="/public/images/fruit4.png" alt="fruit" className='xl:block sm:hidden w-52 absolute top-0 left-[50%] animation-drop_f4 opacity-90' />
              <h1 className="xl:block sm:hidden chelsea absolute top-[435px] xl:right-[200px] right-[90px] text-7xl animation-drop_text">DRINK LAND</h1>
           </div>
            {/* big screen */}
        </div>
    </>
  )
}
