import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { SiYoutubekids } from "react-icons/si";
import CustomBtn from "../CustomBtn/CustomBtn";


export default function Footer() {
  return (
    <div className='bg-gradient-to-r from-orange-50 to-yellow-50 mt-10 py-4'>
        <div className='wrapper'>

            <div className="flex flex-col md:flex-row gap-10 lg:gap-7">
            <div className="flex flex-col w-full md:w-1/2 text-center md:text-start gap-5">
                <span className="text-xl font-semibold">Lorem ipsum, dolor sit amet consectetur adipisicing.</span>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quae aliquid enim, reprehenderit voluptatum tempora!</p>
                <div className='flex items-center gap-1.5'>
                <input type="text" placeholder='Enter your email' className="w-full outline-none border border-gray-400 rounded-3xl px-5 py-2"/>
                <CustomBtn text={"Subscribe"} />
            </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-5 lg:gap-20">
                <div>
                    <span className="text-gray-500">Navigation</span>
                    <ul className="flex flex-row lg:flex-col gap-2 mt-2.5 text-gray-700">
                        <li>Home</li>
                        <li>Menue</li>
                        <li>About us</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div>
                    <span className="text-gray-500">Contact</span>
                      <ul className="flex flex-col gap-2 mt-2.5 text-gray-700">
                        <li>{"(+1)404-872-9912"}</li>
                        <li>hello@yourplatform.com</li>
                    </ul>
                </div>
                <div>
                    <span className="text-gray-500">Adress</span>
                    <p className="mt-2.5 text-gray-700">444 High Road, Wembley, London, United Kingdom HA9 64H</p>
                </div>
            </div>
            </div>
            <span className="block w-full h-[0.5px] bg-gray-300 mt-7"></span>


            <div className='flex items-center justify-between mt-7'>
                <p className="w-1/2">Lorem ipsum dolor sit amet consectetur.</p>
                <div className='hidden sm:flex items-center gap-1.5'>
                    <img src="./images/o.png" className="md:w-10 w-7 md:h-10 h-7"/>
                    <span className='chelsea md:text-base text-sm'>DRINK LAND</span>
                </div>
                <div className="flex items-center gap-1.5 text-orange-400">
                <FaFacebook />
                <FaInstagram />
                <SiYoutubekids />
                </div>
            </div>
    </div>

    </div>
  )
}
