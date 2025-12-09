import React from "react";

const ThirdComponent = () => {
  return (
    <section
      className="my-20"
      aria-label="Agency capability highlight section"
      
    >
      <article
        className="container font-montserrat"
        aria-label="Services and creative message"
      >
        <div className="sm:ml-6 grid grid-cols-1 lg:grid-cols-2 items-center justify-center gap-5">
          {/* Left Column */}
          <div
            className="lg:h-[30vh] flex items-center justify-center lg:justify-start"
            aria-label="Agency capability question"
          >
            <h2
              className="text-2xl sm:text-3xl text-center lg:text-start font-black tracking-tighter mb-16"
              title="Vous cherchez une agence qui sait faire tout ça ?"
            >
              Vous cherchez une agence qui sait faire tout ça ?
            </h2>
          </div>

          {/* Right Column */}
          <section
            className="relative lg:h-[30vh] -translate-y-10 md:translate-y-0 flex flex-col items-center justify-center"
            aria-label="Creative message"
          >
            <h3
              className="cursor-allowed text-[44px] leading-15 md:leading-none tracking-tighter max-w-60 md:max-w-100 sm:text-5xl lg:text-7xl font-black"
              title="Lavie fait bien les choses"
            >
              Lavie fait bien les choses
            </h3>

            {/* Decorative Element - Best Practice */}
            <div
              className="absolute top-0 right-0 sm:right-5 h-full size-10 bg-hash-pattern"
              role="presentation"
              aria-hidden="true"
            ></div>
          </section>
        </div>
      </article>
    </section>
  );
};

export default React.memo(ThirdComponent);
