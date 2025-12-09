import React, { useContext } from "react";
import Button from "./Button";
import "../../HomeComponents/Css/Background.css";
import { Context } from "../../Hook/UseContext";

const Banner = () => {
  const { bannerTitle } = useContext(Context);

  return (
    <section
      className="relative my-15 p-4 md:p-0"
      aria-label="Hero banner section"
    >
      <div
        className="absolute top-0 h-full w-[95%]  bg-hash-pattern"
        aria-hidden="true"
        role="presentation"
      ></div>

      <article className="container" aria-label="Banner content">
        <div className="grid sm:grid-cols-1 md:grid-cols-2 h-[clamp(30vh,35vh+5vw,30vh+20vh)]  relative z-30">
          <header className="mx-auto pt-4" aria-label="Hero main heading">
            <h1
              className="text-5xl max-w-80 md:max-w-100 text-center lg:text-6xl md:-translate-y-10 mb-6 lg:mb-0 font-black tracking-tighter"
              title="Vous êtes au bon endroit"
            >
              {bannerTitle}
            </h1>
          </header>

          <div
            aria-label="Primary call-to-action"
            className="flex justify-center md:justify-start"
          >
            <Button />
          </div>
        </div>
      </article>
    </section>
  );
};

export default React.memo(Banner);
