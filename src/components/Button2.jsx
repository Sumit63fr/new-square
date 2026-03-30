import React from "react";

const Button2 = ({ text,  type, svg, onClick }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`cursor-pointer border  hover:border-black transition-all ease-in-out duration-300 border-[#EDEDED] px-[15px] py-[14px] rounded-full flex flex-row gap-[10px] items-center justify-center  text-[16px] font-semibold `}
        >
            {svg}
            {text}
        </button>
    );
};

export default Button2;