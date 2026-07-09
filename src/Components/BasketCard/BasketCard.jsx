import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { FaTrashAlt } from "react-icons/fa";
import { CartContext } from "../../Context/CartContext";
import { useContext } from "react";

export default function BasketCard({setIsModalOpen , item , removeItem}) {
  const {cart , setCart , sumValue} = useContext(CartContext)
  const increasItemCount = (id) => {
    const newCart = cart.map(item => {  
      if (item.id === id) {
        return{
          ...item,
          count: item.count +1
        }
      }
      return item
    })
    setCart(newCart)
    
  }
 
  const decrementCount = (id) => {
    const currentItem = cart.find(item => item.id === id);

      if (currentItem.count === 1) {
        setCart(cart.filter(item => item.id !== id));
        return;
      }

    const newCart = cart.map(item =>
      item.id === id
        ? { ...item, count: item.count - 1 }
        : item
    );

    setCart(newCart);
};


  return (
    <div className="flex items-center justify-between bg-amber-200 lg:gap-5 md:gap-2.5 product box border-2 border-amber-300 px-4 py-2.5 sm:p-1 md:py-3 lg:px-4 md:px-2.5 rounded-3xl">
      <div className="shrink-0 flex items-center gap-2">
        <img src={item.image} className="lg:w-28 md:w-20 w-16 lg:h-28 md:h-20 h-16 rounded-3xl object-cover" />
        <span className="md:text-xl text-sm font-semibold">
          {item.name}
        </span>
      </div>
    
      <div>
        <span className="md:text-base text-sm font-semibold">{item.price}$</span>
      </div>
    
      <div className="text-sm md:text-base flex items-center gap-1.5">
        <button onClick={() => decrementCount(item.id)}>
            <FaMinus />
        </button>
        <span>{item.count}</span>
        <button onClick={() => increasItemCount(item.id)}>
            <FaPlus />
        </button>
      </div>
    
      <div className="text-sm md:text-base" onClick={() => removeItem(item.id)} >
        <FaTrashAlt />
      </div>
                
    </div>
  )
}
