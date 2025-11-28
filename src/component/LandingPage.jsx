import React from 'react';
// import { FaArrowUp } from "react-icons/fa";
import { motion } from "framer-motion";

const LandingPage = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className="w-full h-fit bg-zinc-900 pt-1 text-white">

      {/* Heading Section */}
      <div className="textstructure mt-52 px-20">
        {["We Create", "Eye Opening", "Presentations"].map((text, index) => (
          <div key={index} className="masker">
            <div className="w-fit flex items-end overflow-hidden">
              
              {/* Red box only for second line */}
              {index === 1 && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "9vw" }}
                  transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }}
                  className="mr-4 w-[9vw] h-[6vw] rounded-md -top-[.5vw] relative bg-red-500"
                ></motion.div>
              )}

              <h1 className="pt-[2vw] uppercase text-3xl md:text-[9vw] leading-[7.5vw] tracking-tighter font-bold">
                {text}
              </h1>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="border-t border-zinc-800 mt-20 flex justify-between items-center py-5 px-20 text-white">
        {["For public and private companies", "From the first pitch to IPO"].map((item, index) => (
          <p key={index} className="text-md font-light tracking-tight leading-none">
            {item}
          </p>
        ))}

        <div className="start flex items-center gap-5">
          <div className="px-5 py-2 border border-zinc-400 font-light text-md uppercase rounded-full cursor-pointer">
            Start the project
          </div>

          {/* <div className="w-9 h-9 flex items-center justify-center border border-zinc-400 rounded-full cursor-pointer">
            <FaArrowUp className="rotate-45" />
          </div> */}
        </div>
      </div>

    </div>
  );
};

export default LandingPage;
