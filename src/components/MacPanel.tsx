import React from "react";
import { Layout } from "antd";
import MacContent from "./MacContent";
import MacFooter from "./MacFooter"
import MacNavbar from "./MacNavbar"

const Navbar: React.FC = () => {
 
  return (
    <Layout className="design-mac 2xl:flex 2xl:flex-col 2xl:justify-center 2xl:justify-evenly xl:flex xl:flex-col xl:justify-center xl:justify-evenly lg:flex lg:flex-col lg:justify-center lg:justify-evenly md:flex md:flex-col md:justify-center md:justify-evenly sm:flex sm:flex-col sm:justify-center sm:justify-evenly flex flex-col justify-center justify-evenly 2xl:h-full 2xl:w-full xl:h-full xl:w-full lg:h-full lg:w-full md:h-full md:w-full sm:h-full sm:w-full h-full w-full">
      <MacNavbar />
      <MacContent /> 
      <MacFooter />
    </Layout>
  );
};

export default Navbar;
