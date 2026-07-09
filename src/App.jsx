
import { RouterProvider } from "react-router"
import router from "./routes"
import "./index.css"
import SearchProvider from "./Context/SearchContext"
import CartProvider from "./Context/CartContext"

function App() {
 

  return (
    <CartProvider>
      <SearchProvider>
        <RouterProvider router={router} />
      </SearchProvider>
    </CartProvider>
  )
}

export default App
