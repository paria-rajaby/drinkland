import productsData from "../../data/Products";
import { MdKeyboardArrowUp } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";
import { BsSearchHeart } from "react-icons/bs";
import { PiTextColumnsBold } from "react-icons/pi";
import { FaArrowDownWideShort } from "react-icons/fa6";
import ProductBoxRow from "../../Components/ProductBox/ProductBoxRow";
import ProductBoxCol from "../../Components/ProductBox/ProductBoxCol";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { useContext } from "react";
import { SearchContext } from "../../Context/SearchContext";
import { CartContext } from "../../Context/CartContext";

export default function Category() {  
  const {searchValue , setSearchValue} = useContext(SearchContext)
  const {cart , setCart} = useContext(CartContext)

  const {slug} = useParams() 

  const [products , setProducts] = useState([])
  const [allProducts , setAllProducts]= useState([])
  const [filter , setFilter] = useState("All")
  const [isOpen , setIsOpen] = useState(false)
  const [form , setForm] = useState(() =>{
    return  localStorage.getItem("formStatus") || "row"
  })
  const menuRef = useRef(null)
  useEffect(() => {
    function handleClickOutside(event) {     
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("click" , handleClickOutside)

    return () => {
      document.removeEventListener("click" , handleClickOutside)
    }
  }, [])
  useEffect(() => {
  let filteredProducts = productsData.filter(
    (product) => product.category === slug
  );

  if (filter === "Popular Items") {
    filteredProducts = filteredProducts.filter(
      (product) => product.isPopular === true
    );
  }

  if (filter === "New Items") {
    filteredProducts = filteredProducts.filter(
      (product) => product.isNew === true
    );
  }

  if (filter === "Cheapest Items") {
    filteredProducts = filteredProducts.filter(
      (product) => product.isCheap === true
    );
  }

  setAllProducts(filteredProducts);
  setProducts(filteredProducts);
}, [slug, filter]);

  const formStatusHandler = (status) => {
    localStorage.setItem("formStatus" , status)
    setForm(status)
  }
  const changeFilter = (type) => {
    setFilter(type);
    setIsOpen(false)
  }
  const orderItemHandler = (id) => {
    const newCart = JSON.parse(localStorage.getItem("cart")) || []

    const cartItem = newCart.find((item) => item.id === id)
    if (cartItem) {
     cartItem.count +=1 ;
    } else {
     const product = productsData.find((item) => item.id === id)
     newCart.push({...product,count:1})
    }
 
 setCart(newCart)
  }
useEffect(() => {
  const filteredProducts = allProducts.filter(product => product.name.toLowerCase().includes(searchValue.toLocaleLowerCase()))
  setProducts(filteredProducts)
},[searchValue , allProducts])

  return (
    <div  className='wrapper mt-20'> 
      <div className='border-2 border-yellow-300 shadow-sm p-4 rounded-3xl flex flex-col gap-2.5'>
        <span className="text-2xl font-semibold">{slug}</span>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2.5'>
            <div className="w-[50%] sm:w-full flex items-center relative xl:hidden">
              <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} type="text" placeholder="search here..." className="w-full bg-amber-200 sm:p-1 p-0.5 outline-none rounded-xl" />
              <div className="absolute hidden sm:block right-2">
                <BsSearchHeart />
              </div>
            </div>


            <div className="relative" ref={menuRef}  >
              <div onClick={() => setIsOpen(prev => !prev)} className="flex items-center sm:text-base text-sm cursor-pointer gap-2.5 py-0.5 sm:py-1 px-1 sm:px-2 rounded-3xl border-2 border-yellow-300 shadow-sm ">
              <span>{filter}</span>
              <div>
                {isOpen ? <MdKeyboardArrowDown /> : <MdKeyboardArrowUp />}
              </div>
            </div>

            {/* sub menu */}
              {
                isOpen && (
              <div className="w-60 absolute top-10 p-4 px-8 rounded-3xl shadow-sm bg-white border-4 border-yellow-400">
                <ul>
                  <li onClick={() => changeFilter("All")} className="text-lg font-semibold cursor-pointer">All</li>
                  <span className="w-full h-0.5 bg-yellow-400 block mt-2 mb-5"></span>
                  <li onClick={() => changeFilter("Popular Items")} className="text-lg font-semibold cursor-pointer">Popular Items</li>
                  <span className="w-full h-0.5 bg-yellow-400 block mt-2 mb-5"></span>
                  <li onClick={() => changeFilter("New Items")} className="text-lg font-semibold cursor-pointer">New Items</li>
                  <span className="w-full h-0.5 bg-yellow-400 block mt-2 mb-5"></span>
                  <li onClick={() => changeFilter("Cheapest Items")} className="text-lg font-semibold cursor-pointer">Cheapest Items</li>
                  <span className="w-full h-0.5 bg-yellow-400 block mt-2 mb-5"></span>
                </ul>
              </div>
                )
              }
            {/* sub menu */}
            </div>


          </div>
          <div className='text-xl flex items-center gap-2.5'>
            <div onClick={() => formStatusHandler("col")}>
              <PiTextColumnsBold />
            </div>
            <div onClick={() => formStatusHandler("row")}>
              <FaArrowDownWideShort />
            </div>
          </div>
        </div>
      </div>

      {
        form == "col" ?
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductBoxCol
              key={product.id}
              product={product}
              orderItemHandler={() => orderItemHandler(product.id)}
            />
            ))}
      </div>
        :
        <div className="mt-10 grid grid-cols-1 gap-5">
          {products.map((product) => (
            <ProductBoxRow 
            key={product.id}
            product={product}
            orderItemHandler={() => orderItemHandler(product.id)}
          />
          ))}
      </div>
      }
    </div>
  )
}
