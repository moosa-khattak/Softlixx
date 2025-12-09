import { Link } from '@tanstack/react-router';
import React from 'react'
import { FaAngleRight } from 'react-icons/fa';

const Button = () => {
  return (
    <>
      <div className="mx-auto md:m-auto ">
        <Link
          to={"/Contact"}
          className="text-[22px] font-black flex items-center gap-2 sm:gap-3 bg-black text-white px-8 py-4 rounded-full "
        >
          <span>Contactez-nous</span>{" "}
          <span className="bg-white mt-1 p-1 text-black b rounded-full">
            <FaAngleRight className="" />
          </span>
        </Link>
      </div>
    </>
  );
}

export default Button
