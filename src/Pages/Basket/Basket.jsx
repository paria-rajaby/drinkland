import {useState } from "react";
import BasketCard from "../../Components/BasketCard/BasketCard";
import Modal from "../../Components/Modal/Modal";


import { useContext } from "react";
import { CartContext } from "../../Context/CartContext";


export default function Basket() {
 const [isModalOpen , setIsModalOpen] = useState(false)
 const [selectedId , setSelectedId] = useState(null)
 const {cart , sumValue , sumPriceValue} = useContext(CartContext)
 
 
 const removeItem = (id) => {
  setSelectedId(id)
  setIsModalOpen(true)
 }
  return (
    <>
    <div className="wrapper mt-20">
      <span className="text-2xl font-semibold">Your Basket Items</span>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {
            cart.length ?  cart.map((item) => (
              <BasketCard setIsModalOpen={setIsModalOpen} key={item.id} item={item} removeItem={removeItem} />
            )) : <span className="text-center bg-amber-50 py-2 rounded-3xl shadow-md">Your Basket Is Empty!</span>
         
        } 
      </div>

      {/* line */}
      <span className="w-1/2 h-0.5 bg-gray-300 block mt-10"></span>
      {/* line */}
        
      <div className="mt-7 flex flex-col gap-2.5">
        <div>
          <span className="text-xl">Total Count : {sumValue} </span>
        </div>
        <div>
          <span className="text-xl">Total Count : {sumPriceValue}$</span>
        </div>
      </div>

      
      {
        isModalOpen && <Modal setIsModalOpen={setIsModalOpen} selectedId={selectedId} />
      }
     
    </div>
     
    </>
  )
}
