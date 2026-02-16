import { motion } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";

function LandingPage() {
  
  return (
    <div data-scroll data-scroll-speed='-.3' className="w-full h-screen bg-zinc-900 pt-2">
      <div className="text mt-44 px-20 ">
        {["we create", "eye opening", "presentations"].map((item, index) => (
          <div key={index} className="masker ">
            <div className="w-fit flex">
              {index === 1 && (<motion.div initial={{width:0}} animate={{width:'9vw'}} transition={{ease:[0.76, 0, 0.24, 1], duration:1}} className=" mr-[1vw] my-[.5vw] w-[8vw] h-[5.5vw] rounded-md  bg-red-600">
                
                 </motion.div>)}
              <h1 className="uppercase text-[7.5vw] leading-[6.5vw] tracking-tighter font-semibold ">
                {item}{" "}
              </h1>
            </div>
          </div>
        ))}

        <div className="border-t-[1px] border-zinc-700 mt-16 flex items-center justify-between py-4 px-16">
          {[
            "For public and private companies",
            "From the first pitch to IPO",
          ].map((item, index) => (
            <p
              key={index}
              className="text-md font-light tracking-tight leading-none "
            >
              {item}
            </p>
          ))}

          <div className="flex items-center gap-5">
            <div className="px-4 py-2 border-[2px] border-zinc-600 font-light text-md uppercase rounded-full  ">
              {" "}
              Start the project
            </div>

            <div className="h-10 w-10 rounded-full border-[2px] border-zinc-600 flex items-center justify-center">
              <span className="rotate-[45deg]">
                <FaArrowUpLong />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
