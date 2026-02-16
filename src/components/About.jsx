import React from 'react'

function About() {
  return (
    <div className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black'>
      <h1 className=' text-[3.5vw] tracking-tight leading-[5vw]'>We craft category-defining presentations, brand <br /> identities, and digital experiences that drive <span className='border-b-2 border-zinc-900'> funding</span>,  <span className='border-b-2 border-zinc-900'>sales</span>, and <span className='border-b-2 border-zinc-900'>market leadership</span>.</h1>

      <div className='w-full flex gap-5 border-t-1 border-[#8fa344] mt-16 pt-8'>
        <div className='w-1/2'>
        <h1 className='text-[4vw]'>How we can help:</h1>
        <button className=' uppercase flex gap-4 items-center mt-6 px-8 py-4 bg-zinc-900 rounded-full text-white'>Read more
          <div className='h-2 w-2 bg-zinc-100 rounded-full'></div>
        </button>
        </div>

        <div className="w-1/2 h-[70vh] bg-red-600 rounded-2xl ">

        </div>
      </div>
    </div>
  )
}

export default About