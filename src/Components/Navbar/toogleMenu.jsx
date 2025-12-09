// MenuToggleIcon.jsx

import React from "react";

const MenuToggleIcon = ({ menu }) => {
  return (
    <div className="flex flex-col h-6 w-6 justify-around items-center">
      {/* Top Bar */}
      <span
        className={`
          block h-0.5 w-full bg-black rounded-full transition-all duration-500 ease-in-out
          ${menu ? "translate-y-1.5 rotate-45" : "translate-y-0 rotate-0"}
        `}
      ></span>

      {/* Middle Bar */}
      <span
        className={`
          block h-0.5 w-full bg-black rounded-full transition-all duration-500 ease-in-out
          ${menu ? "opacity-0" : "opacity-100"}
        `}
      ></span>

      {/* Bottom Bar */}
      <span
        className={`
          block h-0.5 w-full bg-black rounded-full transition-all duration-500 ease-in-out
          ${menu ? "-translate-y-[9.5px] -rotate-45" : "translate-y-0 rotate-0"}
        `}
      ></span>
    </div>
  );
};

export default MenuToggleIcon;
