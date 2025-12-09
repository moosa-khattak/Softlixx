import React, { useState } from "react";
import logo from "../../assets/Logo/logo.svg";
import Navlink from "./Navlink";
import MenuToggleIcon from "./toogleMenu";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <>
      <header
        className="container mt-2 sticky top-0 z-50 font-montserrat"
        role="banner"
      >
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="/" aria-label="Homepage">
            <img
              src={logo}
              alt="Logo"
              className="cursor-pointer w-40 h-7 relative z-50"
            />
          </a>

          {/* Menu Toggle Button */}
          <button
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            className="flex gap-2 items-center relative z-50 cursor-pointer"
          >
            <MenuToggleIcon menu={menu} />
            <span className="font-extrabold text-3xl relative -top-1">
              menu
            </span>
          </button>
        </div>

        {/* Mobile Navigation */}
      </header>
      <Navlink menu={menu} setMenu={setMenu} />
    </>
  );
};

export default Navbar;
