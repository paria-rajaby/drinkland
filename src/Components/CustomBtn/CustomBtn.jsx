import { Link } from 'react-router'

export default function CustomBtn({text , to}) {
  return (
      
    <Link className="pointer-events-auto bg-orange-400 hover:bg-orange-500 hover:scale-105 active:scale-95 transition-all duration-300 text-white rounded-full sm:px-5 px-2 py-2 shadow-md hover:shadow-xl text-sm md:text-base" to={to}>{text}</Link>
    
  )
}
