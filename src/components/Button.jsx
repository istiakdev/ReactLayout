import React from "react";

export const Button = ({children,className}) => {
  return (
    <button className={` px-5 py-2 font-bold rounded-2xl text-2xl hover:bg-white hover:text-black hover:border hover:border-red-500 hover:scale-100 duration-500  ${className}`}>
    {children}
    </button>
  );
};
