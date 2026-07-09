import CustomBtn from "../CustomBtn/CustomBtn";

export default function CategoryCard({category}) {
  return (
    <div className="flex gap-3 bg-amber-200 rounded-3xl p-2.5">
        <img src={category.img} alt="" className="shrink-0 md:w-[200px] md:h-[200px] w-[150px] h-[150px] rounded-3xl object-cover" />
        <div>
            <div className="flex flex-col">
            <span className="text-xl font-semibold">{category.title}</span>
            <p className="mt-3 md:line-clamp-none line-clamp-3">{category.desc}</p>
        </div>
         <div className="flex justify-end mt-3 mr-3">
            <CustomBtn text={"See more"} to={`/page/category/${category.slug}`}/>
         </div>
        </div>
    </div>
  )
}
