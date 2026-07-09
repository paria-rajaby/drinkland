import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router";

export default function BestItemsCard({items}) {
  return (
    <div className={`bg-gradient-to-r from-orange-100 via-amber-100 to-yellow-100 custom_background_shadow rounded-3xl pt-2 pl-2 pr-2`}>
      <div className="custom-img_card">
        <img src={items.img} alt="drink" className='h-96 w-full object-cover rounded-3xl' />
      </div>
      <div className='px-5 flex items-center justify-between'>
        <div className='flex flex-col items-center my-2'>
          <span className="md:text-xl  font-medium">{items.name}</span>
          <span className="text-xs py-1 px-2 my-2 bg-[#FFE8B6] text-[#7C4A03] rounded-3xl">{items.category}</span>
        </div>

        <span className="block w-[0.5px] h-10 ml-5 bg-stone-800"></span>

        <div className='flex flex-col items-center'>
          <span className="md:text-xl font-semibold">{items.price}$</span>
          <div className="flex items-center">
            <Link to={items.to}>
              <button className="md:text-base text-xs">Order Now</button>
              <MdArrowOutward />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
