import AboutUsCard from "../AboutUsCard/AboutUsCard";

import { SiFresh } from "react-icons/si";
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineWorkspacePremium } from "react-icons/md";
import { TbHealthRecognition } from "react-icons/tb";
import CustomBtn from "../CustomBtn/CustomBtn";

 const AboutUsCardDetails = [
  {id: 1 , icon: <SiFresh />, title:"Fresh Ingredients" , desc:"We use fresh fruits and premium ingredients to create delicious and refreshing beverages every day."},
  {id: 2 , icon: <TbTruckDelivery />, title:"Fast Delivery", desc:"Your favorite drinks are prepared quickly and delivered while they're still fresh and cold."},
  {id: 3 , icon: <MdOutlineWorkspacePremium />, title:"Premium Quality" , desc:"Every beverage is made with care to ensure the best taste and consistent quality." },
  {id: 4 , icon: <TbHealthRecognition  />, title:"Healthy Choices" , desc:"From fresh juices to smoothies, we offer tasty drinks made with your well-being in mind."},
  ]

export default function AboutUs() {
  return (
    <div className="mt-20 wrapper flex flex-col">
       <div className="flex items-center justify-between gap-7">
        <div className="flex flex-col gap-4 w-1/2">
            <span className="text-4xl">Why Choose Us?</span>
            <p>Discover why thousands of customers choose Drink Land for fresh ingredients, premium quality, and fast service. Every drink is crafted to deliver the perfect taste and a refreshing experience.</p>
        </div>
        <div>
            <CustomBtn text={"Join Now"} />
        </div>

       </div>



       <div className="grid lg:grid-cols-4 grid-cols-2 sm:gap-10 gap-5 mt-10">
        {
            AboutUsCardDetails.map((detail) => (
                <AboutUsCard key={detail.id} detail={detail}/>
            ))
        }
       </div>
    </div>
  )
}
