
import CategoryCard from '../CategoryCard/CategoryCard'
  const categories = [
  {id: 1 , title:"Coffee" ,slug:"coffee" , img:"./public/images/drink3.jpg" , desc:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perferendis sed ipsam libero amet, labore vero ipsum nihil corporis aut possimus eaque error et dolore ullam veritatis doloremque praesentium aperiam accusamus."},
  {id: 2 , title:"Smoothie",slug:"smoothie" , img:"./public/images/drink1.jpg"  , desc:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perferendis sed ipsam libero amet, labore vero ipsum nihil corporis aut possimus eaque error et dolore ullam veritatis doloremque praesentium aperiam accusamus."},
  {id: 3 , title:"Juice" ,slug:"juice" ,  img:"./public/images/drink2.jpg" , desc:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perferendis sed ipsam libero amet, labore vero ipsum nihil corporis aut possimus eaque error et dolore ullam veritatis doloremque praesentium aperiam accusamus." },
  {id: 4 , title:"Shake" ,slug:"shake" ,  img:"./public/images/drink4.jpg" , desc:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perferendis sed ipsam libero amet, labore vero ipsum nihil corporis aut possimus eaque error et dolore ullam veritatis doloremque praesentium aperiam accusamus."},
  ]


export default function () {
  return (
    <div className='mt-20 wrapper'>
        <h3 className="chelsea text-center text-4xl font-normal">CATEGORIES</h3>
       <div className=' grid xl:grid-cols-2 grid-cols-1 gap-5 mt-10'>
        {
          categories.map((category) => (
            <CategoryCard key={category.id} category={category}/>
          ))
        }
       </div>
    </div>
  )
}
