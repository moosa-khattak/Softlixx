import { Link } from "@tanstack/react-router";
import React from "react";
import { footerData, socialMedia } from "./footr";
import FooterImage from "../../assets/Footer/FooterImage.svg";

const Footer = () => {
  return (
    <footer className="mt-20 my-8 md:mt-0 font-montserrat">
      <div className="container">
        {/* Footer Info Grid */}
        <section className="grid grid-cols-1 justify-center text-center mb-8 md:mb-8 md:text-start gap-4 md:grid-cols-2 lg:grid-cols-4">
          {footerData.map((data, index) => (
            <article className="mx-auto" key={index}>
              <h2 className="text-3xl font-black">{data.h2}</h2>
              <p>{data.p1}</p>
              <p>{data.p2}</p>
              <p>{data.p3}</p>
            </article>
          ))}

          {/* Social Media Links */}
          <nav
            aria-label="Social Media Links"
            className="flex mt-4 justify-center md:mr-10 lg:mr-0 gap-3"
          >
            {socialMedia.map((social, index) => (
              <Link to={social.link} key={index}>
                <img
                  src={social.image}
                  alt={social.alt}
                  className="scale-110"
                />
              </Link>
            ))}
          </nav>
        </section>

        {/* Footer Image and Legal Links */}
        <section className="mt-4">
          <figure>
            <img
              src={FooterImage}
              alt="Footer Illustration"
              className="scale-105"
            />
          </figure>

          <nav aria-label="Legal Links" className="text-end mt-2">
            <Link to="" className="border-r-2 border-[#4B5563] px-1.5 mx-1.5">
              Mentions légales
            </Link>
            <Link to="" className="block lg:inline">
              Politique de confidentialité
            </Link>
          </nav>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
