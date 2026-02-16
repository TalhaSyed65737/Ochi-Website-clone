import React, { useEffect, useState } from "react";

function Eyes() {

  const[rotate, setRotate] = useState(0)

  useEffect(()=>{
    window.addEventListener('mousemove', (e)=>{
      let mouseX = e.clientX;
      let mouseY =  e.clientY;

      let diffX = mouseX - window.innerWidth/2;
      //window.innerWidth/2  es cheez ka matlab hai screen ka center

      let diffY = mouseY - window.innerHeight/2

      var angle = Math.atan2(diffY, diffX) * (180/Math.PI)
      setRotate(angle)
      //ye formula hume radians me answer deta hai tu esliye (180/Math.PI) se multiply karte hai Golu
      
      
    })
  })

  return (
    <div className="eyes w-full h-screen overflow-hidden">
      <div data-scroll data-scroll-speed='-.6' className=" relative w-full h-full bg-[url('/images/eyesBg.jpg')] bg-cover bg-center">
        <div className=" flex gap-8 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] ">
          <div className=" flex items-center justify-center w-[15vw] h-[15vw] bg-zinc-100 rounded-full">
            <div className=" relative w-2/3 h-2/3 bg-zinc-900 rounded-full">
              <div style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}} className="line absolute top-1/2 left-1/2  h-5 w-full ">
                <div className="w-5 h-5 bg-zinc-100 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className=" flex items-center justify-center w-[15vw] h-[15vw] bg-zinc-100 rounded-full">
            <div className=" relative w-2/3 h-2/3 bg-zinc-900 rounded-full">
              <div style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}} className="line absolute top-1/2 left-1/2   w-full h-5 ">
                <div className="w-5 h-5 bg-zinc-100 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
