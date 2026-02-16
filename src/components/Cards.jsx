import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen bg-zinc-100 flex gap-5 items-center px-32'>
      <div className="cardContainer w-1/2 h-[50vh]">
      <div className="relative flex items-center justify-center card w-full h-full bg-[#004D43] rounded-xl">
        <img className='w-40' src="/images/ochilogo.svg" alt="" />
        <button className='absolute left-6 bottom-6 px-3 py-1 border-1  border-[#CDEA68] text-[#CDEA68] rounded-full'>&copy; 2024-2028</button>
      </div>
      </div>
      <div className="cardContainer w-1/2 h-[50vh] flex gap-5">
      <div className="card w-1/2 h-full bg-[#060f0d] rounded-xl flex flex-col gap-10 items-center justify-center relative">
      <img className='w-36' src="/images/clutch.svg" alt="" />
        <button className='absolute  bottom-8 uppercase px-3 py-1 border-1 border-zinc-100 rounded-full text-md'>rating 5.0 o clutch</button>
      </div>
      <div className="card w-1/2 h-full bg-[#212121]  rounded-xl  overflow-hidden flex flex-col gap-10 items-center justify-center relative">
      <img className='w-24' src="/images/logo3.png" alt="" />
        <button className=' absolute  bottom-8 text-sm border-1 border-zinc-100 uppercase px-2 py-1  rounded-full'>business bootcamp alumni</button>
      </div>
      </div>
    </div>
  )
}

export default Cards