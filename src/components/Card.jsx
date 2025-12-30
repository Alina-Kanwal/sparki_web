import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const Card = (props) => {
  return (
    <div className="
        bg-linear-to-r from-[#F4FBFD] to-[#EAFBFF] 
        transition-all duration-200
         active:bg-white
    active:from-white active:to-white   /* gradient override */
    active:scale-[0.98]
         w-full max-w-[380px]
      min-h-[520px]        /* SAME height fix */
      rounded-xl 
      p-6 
      m-2 
      flex flex-col justify-between items-center
      text-center
      


    ">
      
      {/* Logo */}
      <div className="flex items-center justify-center rounded-[50px] 
                      w-[90px] h-[90px] sm:w-[100px] sm:h-[100px]
                      bg-linear-to-r from-[#00C3FC] to-[#017CFC]">
        {props.brandlogo}
      </div>

      {/* Heading */}
      <p className="text-[#00234C] font-semibold text-[22px] sm:text-[24px] mt-4">
        {props.heading}
      </p>

      {/* Text */}
      <p className="text-[#676A6D] font-outfit text-[14px] sm:text-[15px] leading-[25px] px-4">
        {props.text}
      </p>

      {/* Button */}
      <button className="
        rounded-[60px] border border-[#00234C] text-[#00234C]
        px-6 py-3 flex items-center gap-2 text-base mt-4
      ">
        {props.buttontext}
        <IoIosArrowRoundForward className="text-2xl" />
      </button>
    </div>
  );
};

export default Card;










    

