import { Link } from "@tanstack/react-router";
import React from "react";
import { FaAngleRight } from "react-icons/fa";

const Detail = () => {
  return (
    <section
      className="mt-15"
      aria-label="Agency details section"
      // Removed role="region" as section with an accessible name has an implicit role of region.
    >
      <article
        className="container font-montserrat"
        aria-label="Verywell Agency Information"
      >
        <div className="grid  grid-cols-1 xl:grid-cols-2 relative ">
          {/* 1st Column (Heading Section) */}
          <div className="xl:w-[90%]" aria-label="Agency headline block">
            <h2
              className="cursor-allowed sticky top-20  text-[50px] sm:text-[60px] lg:text-[68px] xl:text-[78px] text-end mb-9 xl:mb-0 xl:flex xl:flex-col items-end  font-black leading-13 lg:leading-20 tracking-tighter"
              title="L'agence qui met des carrés dans des ronds"
            >
              L'agence qui met des car- rés dans des ronds
            </h2>
          </div>

          {/* 2nd Column (Paragraph/Text Content) */}
          <section
            className="xl:w-[80%] mx-auto  "
            aria-label="Detailed agency description   "
          >
            <div className="text-justify font-medium xl:text-[17px]   ">
              <p>
                Les directeurs marketing et communication se retrouvent souvent
                face à des équations complexes, confrontés à des défis multiples
                intégrant : conjoncture économique, publics hétérogènes
                volatiles et objectifs de ROI ambitieux.
              </p>

              <p>
                Chez Verywell, on adore ce genre de défis et cela fait plus de
                17 ans que ça dure !
              </p>

              <p>
                Nos équipes, déterminées et insatiables, interviennent sur
                toutes les verticales de la communication pour transformer ces
                challenges en succès, en ajoutant toujours une touche créative
                qui fait notre ADN !
              </p>

              <p>
                Alors que ce soit pour un coup de com, ou pour une stratégie à
                long terme, c’est le moment de nous tester !
              </p>
            </div>
            {/* Link Section */}
            <nav
              className="mx-auto md:mx-0 tracking-tighter mt-12  "
              aria-label="Navigation to About page"
            >
              <Link
                to={""}
                className="text-2xl font-black flex gap-3 items-center"
                title="Learn more Contact us"
                aria-label="Go to Contact Page"
              >
                A propos <FaAngleRight className="mt-1" />
              </Link>
            </nav>
          </section>

          {/* Empty Area (Purely for layout/grid positioning)
          {/* Kept as a div for layout, removed the confusing "Semantic: aside" comment. */}
          {/* <div aria-hidden="true"></div>  */}
        </div>
      </article>
    </section>
  );
};

export default Detail;
