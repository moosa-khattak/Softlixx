import { Link } from "@tanstack/react-router";
import React, { useEffect } from "react";
import { FaAngleRight } from "react-icons/fa";
import "../HomeComponents/Css/NavbarMenu.css"

const Navlink = ({ menu, setMenu }) => {
  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/Services" },
    { name: "Contact Us", href: "/Contact" },
  ];

  // Disable scrolling when menu is open
  useEffect(() => {
    if (menu) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
  }, [menu]);

  return (
    <div
      className={`bg-white fixed z-40 h-screen w-full top-0 transition-all duration-500 ease-in-out
      ${menu ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
    >
      {/* MENU LINKS */}
      <div className="h-[80%] flex justify-center">
        <ul className="flex flex-col relative z-30 justify-center gap-3 mx-auto md:gap-6">
          {navigation.map((links, index) => (
            <li
              key={index}
              onClick={() => setMenu(false)}
              className="text-4xl md:text-6xl font-black"
            >
              <Link to={links.href}>{links.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* CONTACT BUTTON */}
      <div
        className={`absolute bottom-12 z-50 mx-auto right-1/2 translate-x-1/2 
        ${menu ? "block" : "hidden"}`}
      >
        <Link
          to={""}
          className="md:text-[32px] font-extrabold flex items-center gap-2 sm:gap-3 bg-black text-white p-3 sm:px-8 sm:py-4 rounded-full"
        >
          <span>Contactez-nous</span>
          <span className="bg-white mt-1 p-1 text-black rounded-full">
            <FaAngleRight />
          </span>
        </Link>
      </div>

      {/* BIG TEXT (BOTTOM) */}
      <div className="hidden md:block absolute bottom-10 md:w-[80%] xl:w-[90%]">
        <p className="md:text-8xl xl:text-[110px] tracking-tighter font-black text-left text-hatch-pattern">
          Qu'est-ce qui vous amène ?
        </p>
      </div>
    </div>
  );
};

export default Navlink;
