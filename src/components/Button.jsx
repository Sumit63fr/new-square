import React from "react";

const Button = ({ text, type, font, bg, onClick, shadow = "" }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`cursor-pointer rounded-full text-[#FFFFFF] w-fit hover:shadow-[0px_12px_43.8px_-10px_#ED1C25] transition-all ease-in-out duration-300 border border-[#ED1C25] px-[18px] py-[10.5px] flex flex-row text-[16px] ${font} ${bg} ${shadow} font-semibold`}
        >
            {text}
        </button>
    );
};

export default Button;
