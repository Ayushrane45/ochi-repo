import React from "react";
// import { motion, useAnimation } from "motion/react";
import { motion, useAnimation } from "framer-motion"


const Featured = () => {
  const cards = [useAnimation(), useAnimation()];

  const handleHover = (index) => {
    cards[index].start({ y: "0%" });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full py-20">
      <div className="w-full px-20 border-b border-zinc-700 pb-20">
        <div className="text-7xl tracking-tighter">Featured Project</div>
      </div>

      <div className="px-10">
        <div className="cards w-full flex gap-10 mt-10">

          {/* CARD 1 */}
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="text-xl text-[#CDEA68]">Salience Labs</h1>

            <h1 className="absolute flex overflow-hidden left-full -translate-x-1/2 
               top-1/2 -translate-y-1/2 text-[#CDEA68] z-9 leading-none 
               tracking-tighter text-8xl">
              {"Salience Labs".split("").map((letter, index) => (
                <motion.span
                  key={index} 

                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </h1>

            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png"
                alt=""
              />
            </div>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="text-xl text-[#CDEA68]">Medallia Experience</h1>

            <h1 className="absolute flex overflow-hidden right-full translate-x-1/2 
               top-1/2 -translate-y-1/2 text-[#CDEA68] z-9 leading-none 
               tracking-tighter text-8xl">
              {"Medallia Experience".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </h1>

            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
                alt=""
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Featured;