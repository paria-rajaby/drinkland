import { FaBasketShopping } from "react-icons/fa6";
import { BsSearchHeart } from "react-icons/bs";
import { RiMenu3Fill } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { SearchContext } from "../../Context/SearchContext";
import { CartContext } from "../../Context/CartContext";

export default function Header() {
  const {searchValue , setSearchValue} = useContext(SearchContext)
  const {cart , sumValue} = useContext(CartContext)

  
  return (
    <>
        <header className="flex xl:flex-row flex-row-reverse wrapper items-center justify-between mt-5">
          {/* bigger screen */}
        <div className="xl:hidden">
            <RiMenu3Fill />
        </div>

        <div className="chelsea w-full xl:w-auto text-center">DRINK LAND</div>

        <div>
          <ul className="xl:flex hidden items-center justify-between gap-4 text-lg font-extrabold chelsea"> 
            <li className="menu_hover_styles"><a>Home</a></li>
            <li className="menu_hover_styles"><a>Menue</a></li>
            <li className="menu_hover_styles"><a>About us</a></li>
            <li className="menu_hover_styles"><a>Contact</a></li>
          </ul>
        </div>
  
        
        <div className="flex items-center gap-4">
            <Link to="/page/basket">
              <div className="relative">
                <FaBasketShopping className="text-xl" />
                {
                  sumValue ?  <span className="absolute -top-1 -left-2 bg-amber-200 border-2 border-amber-300 p-2 rounded-full w-4 h-4 flex items-center justify-center ">{sumValue}</span>
                   : ""
                }
               
              </div>
            </Link>
            <div className="flex items-center relative">
              <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} type="text" placeholder="search here..." className="xl:block hidden bg-amber-200 p-1 outline-none rounded-xl" />
              <div className="absolute right-2 xl:block hidden">
                <BsSearchHeart />
              </div>
            </div>
        </div>
        {/* bigger screen */}

        {/* smaller screen */}

         <div className="block xl:hidden header-2 pt-5">
                      {/* ham menue */}
                        <span className='hidden absolute p-4 bg-amber-300 z-50 w-1/2'>
                          <div>
                            <FaArrowRight />
                          </div>
                          <div>
                            <ul className="xl:hidden flex flex-col items-center justify-between mt-10 gap-4 text-lg font-extrabold chelsea">
                              <li className="menu_hover_styles"><a>Home</a></li>
                              <li className="menu_hover_styles"><a>Menue</a></li>
                              <li className="menu_hover_styles"><a>About us</a></li>
                              <li className="menu_hover_styles"><a>Contact</a></li>
                            </ul>
                          </div>
                        </span>
                      {/* ham menue */}
         </div>

        {/* smaller screen */} 
      </header>
    </>
  )
}
