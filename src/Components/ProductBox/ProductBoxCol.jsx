export default function ProductBoxCol({product , orderItemHandler}) {
  return (
    <>
      <div className="flex flex-col items-center bg-amber-200 gap-5 product box border-2 border-amber-300 p-4 rounded-3xl">
            <div className="w-full">
                <img src={product.image} className="w-full xl:h-72 sm:h-56 h-32 rounded-3xl object-cover" />
            </div>

            <div className="flex flex-col items-center md:gap-5 gap-0">
                <span className="text-xl font-semibold">{product.name}</span>
                <p className="xl:line-clamp-none line-clamp-3 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis nesciunt quis et repellendus expedita blanditiis ipsum aut molestiae amet accusantium!</p>
            </div>
            
            <div className="flex items-center justify-between w-full">
                <span className="text-lg font-semibold">{product.price}$</span>
                <button onClick={orderItemHandler} className="cursor-pointer bg-orange-400 hover:bg-orange-500 hover:scale-105 active:scale-95 transition-all duration-300 text-white rounded-full sm:px-5 px-2 py-2 shadow-md hover:shadow-xl text-sm md:text-base">Order Now</button>
            </div>
            
        </div>
    </>
  )
}
