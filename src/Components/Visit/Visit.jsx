export default function Visit() {
  return (
    <div className='relative mt-20 p-5 bg-gradient-to-r from-amber-300 via-orange-300 to-amber-400 shadow-3xl flex flex-col items-center rounded-3xl'>
      <div className='flex items-center gap-2'>
        <span className='sm:text-5xl text-4xl font-semibold'>We are</span>
      <div className='flex items-center'>
        <img src="./images/o.png" alt="" className='w-16 h-16'/>
        <span className='sm:text-5xl text-4xl font-semibold'>pen</span>
      </div>
      </div>
      <div className='mt-3 flex flex-col items-center gap-2.5 text-2xl font-medium'>
        <span >Monday - Friday</span>
        <span>7AM - 10PM</span>
      </div>
      <div className='mt-5'>
        <span className='bg-white text-orange-500 font-semibold py-2 px-10 rounded-full '>Visit us today!</span>
      </div>
      <p className='mt-10 text-center w-1/2'>📍444 High Road, Wembley, London, United Kingdom HA9 64H</p>
      <img src="./images/visit3.png" alt="" className='absolute w-[200px] h-[300px] left-0 object-cover sm:opacity-80 opacity-0' />
      <img src="./images/visit6.png" alt="" className='absolute w-[200px] h-[300px] right-0 object-cover sm:opacity-80 opacity-0' />
    </div>
  )
}
