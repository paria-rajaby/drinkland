import { createContext , useEffect, useState } from "react"
export const CartContext = createContext()
export default function CartProvider({children}) {
    const [cart , setCart] = useState(JSON.parse(localStorage.getItem("cart")) || [])
    let sumValue = cart.reduce((acc,item) => acc + item.count,0)
    const sumPriceValue = cart.reduce((acc,item) => acc + item.price * item.count,0)

    useEffect(() => {
        localStorage.setItem("cart" , JSON.stringify(cart))
    }, [cart])
  return (
    <CartContext.Provider value={{cart , setCart , sumValue ,sumPriceValue}}>
        {children}
    </CartContext.Provider>
  )
}
