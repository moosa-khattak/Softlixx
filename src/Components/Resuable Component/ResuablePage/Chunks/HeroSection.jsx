import React, { useContext } from "react";
import { Context } from "../../../Hook/UseContext";

const HeroSection = () => {
  const {
    heading1,
    subheading,
    heading2,
    heading3,
    heading4,
    p1,
    p2,
    p3,
    p4,
    p5,
    p6,
  } = useContext(Context);

  return (
    <section className="my-25" aria-label="Hero Section">
      <div className="container font-montserrat">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Left heading */}
          <div className="relative">
            <header className="cursor-allowed leading-15 text-end sticky top-12 w-full">
              <h2 className="text-[68px] font-black tracking-tighter">
                {heading1}
              </h2>
            </header>
          </div>

          {/* Right content */}
          <article className="col-span-2">
            <h4 className="font-black text-[28px] tracking-tighter">
              {subheading}
            </h4>
            <p>{p1}</p>
            <p>{p2}</p>
            <p>{p3}</p>

            <section>
              <h5 className="font-bold tracking-tighter text-[24px]">
                {heading2}
              </h5>
              <p>{p4}</p>
            </section>

            <section>
              <h5 className="font-bold tracking-tighter text-[24px]">
                {heading3}
              </h5>
              <p>{p5}</p>
            </section>

            <section>
              <h5 className="font-bold tracking-tighter text-[24px]">
                {heading4}
              </h5>
              <p>{p6}</p>
            </section>
          </article>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
