import { motion, useAnimation } from "framer-motion";
import React from "react";

function Featured() {
  const cards = [useAnimation(), useAnimation()];

  const greenColor = "#CDEA68";

  const handleHover = (index) => {
    // es line ka matlab hai: move from y: '100%' to y: '0' (visible) , and make the color to given color
    cards[index].start({ y: "0", color: greenColor });
  };
  const onHoverEnd = (index) => {
    // es animation ka matlab hai: move from y: '0' to y: '100%' (hidden) , and make color again transparent
    cards[index].start({ y: "100%", color: 'transparent' });
  };

  return (
    <div className="py-20 w-full">
      <div className="w-full px-20 border-b-[1px] border-zinc-700 pb-10 ">
        <h1 className="text-[3.5vw] tracking-tight">Featured Products</h1>
      </div>

      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-8">
          <motion.div
            //onHoverStart pe handleHover function chalana aur es me index 0 bhejo joki ooper recieve karega
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => onHoverEnd(0)}
            whileHover={{ z: 20 }}
            className="cardContainer w-1/2 h-[80vh] relative overflow-visible "
          >
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="overflow-hidden">
                 <h1 className="leading-none tracking-tight text-[6vw] uppercase text-[#CDEA68] font-bold whitespace-nowrap">
                   {"sailience labs".split("").map((item, index) => (
                <motion.span
                  className="inline-block"
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                >
                  {item}
                </motion.span>
              ))}
            </h1>
              </div>
            </div>
            <div className="card w-full h-full  rounded-xl overflow-hidden ">
              <img
                className="w-full h-full bg-cover"
                src="/images/img1.png"
                alt="image"
              />
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => onHoverEnd(1)}
            whileHover={{ z: 20 }}
            className="cardContainer w-1/2 h-[80vh]  rounded-xl overflow-visible relative"
          >
            <div className="card w-full h-full  rounded-xl ">
              <h1 className="absolute right-full translate-x-1/2 top-1/2 -translate-y-1/2 leading-none tracking-tight text-[6vw] uppercase text-[#CDEA68] font-bold whitespace-nowrap ">
                {"medallia experience".split("").map((item, index) => (
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={cards[1]}
                    transition={{
                      ease: [0.22, 1, 0.36, 1],
                      delay: index * 0.05,
                    }}
                    className="inline-block"
                  >
                    {item}
                  </motion.span>
                ))}
              </h1>
              <img
                className="w-full h-full bg-cover"
                src="/images/img2.png"
                alt="image"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
