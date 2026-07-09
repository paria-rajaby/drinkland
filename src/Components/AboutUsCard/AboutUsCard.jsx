import CustomBtn from "../CustomBtn/CustomBtn"
export default function AboutUsCard({detail}) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border-2 border-orange-200 bg-white shadow-lg px-4 py-6 hover:-translate-y-3 hover:shadow-2xl hover:border-orange-400 transition-all duration-300">
       <div className="text-4xl text-orange-400">{detail.icon}</div>
       <div>
        <span className="text-2xl font-medium">{detail.title}</span>
       </div>
       <div>
        <p className="sm:line-clamp-none line-clamp-3">{detail.desc}</p>
       </div>
       <div className="flex h-full items-end">
        <CustomBtn text={"Join Now"}/>
       </div>
    </div>
  )
}
