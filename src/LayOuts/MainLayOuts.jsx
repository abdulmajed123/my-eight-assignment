import React from "react";
import NavBar from "../Component/NavBar";
import { Outlet } from "react-router";
import Footer from "../Component/Footer";

const MainLayOuts = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar></NavBar>

      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default MainLayOuts;
