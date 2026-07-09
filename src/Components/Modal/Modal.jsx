import { useContext, useEffect, useRef } from "react";
import { TiDeleteOutline } from "react-icons/ti";
import { CartContext } from "../../Context/CartContext";

export default function Modal({setIsModalOpen , selectedId}) {
  const modalRef = useRef(null)
  const {cart , setCart} = useContext(CartContext)

  useEffect(() => {
        const handleClick = (event) => {
        
         if (modalRef.current && !modalRef.current.contains(event.target) ) {
            setIsModalOpen(false)
         }
        }

        document.addEventListener("mousedown" , handleClick)
       
        return () => {
          document.removeEventListener("mousedown" , handleClick)  
        }
  },[])
  const deleteProduct = () => {
    const newCart = cart.filter(item => item.id !== selectedId)
    setCart(newCart)
    setIsModalOpen(false)
  }

    
  return (
    <div className="flex items-center justify-center fixed inset-0 bg-black/40 backdrop-blur-sm z-50">
      <div ref={modalRef} className="flex flex-col sm:p-5 p-2 bg-white shadow-2xl border-4 border-yellow-300 rounded-3xl w-1/2 h-1/2">
        <div className="flex items-center justify-between">
          <span className="text-lg">
          Remove
         </span>
          <div className="text-2xl" onClick={() => setIsModalOpen(false)} >
            <TiDeleteOutline />
          </div>
        </div>
    
        <div className="sm:text-2xl text-lg text-center font-semibold m-auto">
          <span>Are you sure want to remove this item from your basket?</span>
        </div>
    
        <div className="flex items-center justify-between">
          <button onClick={deleteProduct} className="border-2 border-green-500 sm:py-1 py-0.5 sm:px-5 px-3.5 rounded-3xl bg-green-200 hover:bg-green-300 hover:border-green-600 hover:-translate-y-0.5 transition-all cursor-pointer">Yes</button>
          <button className="border-2 border-red-500 sm:py-1 py-0.5 sm:px-5 px-3.5 rounded-3xl bg-red-200 hover:bg-red-300 hover:border-red-600 hover:-translate-y-0.5 transition-all cursor-pointer" onClick={() => setIsModalOpen(false)}>No</button>
        </div>
      </div>
    </div>
  )
}
