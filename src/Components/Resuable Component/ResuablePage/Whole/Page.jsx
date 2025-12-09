import { Context } from "../../../Hook/UseContext";
import Banner from "../../Banner/Banner";
import HeroSection from "../Chunks/HeroSection";
import LinkSection from "../Chunks/LinkSection";

import { HeroData } from "../Data/Data";

const Page = () => {
  return (
    <Context.Provider value={HeroData} >
      <HeroSection />
      <Banner /> 
      <LinkSection />
    </Context.Provider>
  );
};

export default Page;
