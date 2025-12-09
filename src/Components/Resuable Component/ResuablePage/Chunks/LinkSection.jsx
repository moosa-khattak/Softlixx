import React from "react";
import "./Link.css";
import { data } from "../Data/Data";
import { Link } from "@tanstack/react-router";

const LinkSection = () => {
  return (
    <section className="mt-20 mb-30" >
      <div className="container relative font-montserrat">
        <h2 className="sticky top-1/2 text-center text-7xl md:text-8xl lg:text-[170px] font-black -z-10 text-stroke-2 mb-15">
          un aperçu ?
        </h2>

        <div className="w-[80%] m-auto space-y-20">
          {data.map((item) => (
            <article key={item.id}>
              <Link
                to={"#"}
                className={`flex flex-col ${item.id % 2 === 0 ? "items-end" : ""}`}
              >
                <figure>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-110 lg:w-150"
                  />
                  <figcaption className="sr-only">{item.title}</figcaption>
                </figure>
                <h2 className="text-[28px] font-black tracking-tighter">
                  {item.title}
                </h2>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LinkSection;
