import BestItemsCard from "../BestItemsCard/BestItemsCard"
  const drinksItems = [
  {id: 1 , name: "Ice Americano" , category:"Coffee" , price: 22, img:"./public/images/drink3.jpg" , bg: "bg-[#EED9C4]", to:"/page/category/coffee"},
  {id: 2 , name: "Blueberry Smoothie" , category:"Smoothie", price: 25, img:"./public/images/drink1.jpg" , bg: "bg-violet-200", to:"/page/category/smoothie"},
  {id: 3 , name: "Orange Juice" , category:"Juice" , price: 12, img:"./public/images/drink2.jpg" , bg: "bg-orange-200", to:"/page/category/juice"},
  {id: 4 , name: "Peanut shake" , category:"Shake" , price: 12, img:"./public/images/drink4.jpg" , bg: "bg-amber-200" , to:"/page/category/shake"},
  ]

function BestItems() {

  return (
    <div className="mt-20 wrapper">
        <h3 className="chelsea text-center text-4xl font-normal">OUR BEST ITEMS</h3>
        <div className="grid xl:grid-cols-4 sm:grid-cols-2 gap-10 mt-10">
            {drinksItems.map((items) => (
              <BestItemsCard key={items.id} items={items} />
            ))}
        </div>
    </div>
  )
}

 export default BestItems
