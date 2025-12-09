import facebook from "../../assets/Footer/Facebook.svg";
import linkdin from "../../assets/Footer/linkdin.svg";
import instagram from "../../assets/Footer/instagram.svg";
import { Link } from "@tanstack/react-router";

export const socialMedia = [
  {
    image: facebook,
    alt: "Facebook",
    link: "",
  },
  {
    image: linkdin,
    alt: "linkdin",
    link: "",
  },
  {
    image: instagram,
    alt: "instagram",
    link: "",
  },
];

 export const footerData = [
  {
    h2: "Toulouse",
    p1: "35 allée des Demoiselles,",
    p2: "31400 Toulouse",
    p3: "+33 5 47 74 75 00",
  },
  {
    h2: "Paris",
    p1: "12 rue Martel,",
    p2: "75010 Paris",
    p3: "+33 1 82 83 09 00",
  },
  {
    h2: "Contact",
    p1: "Et si on allait plus loin ?",
    p2: <span className="invisible">....</span>,
    p3: (
      <Link to={""} className="bg-black text-white  px-3 py-1.5 rounded-sm   ">
        CLIQUEZ ICI
      </Link>
    ),
  },
];
