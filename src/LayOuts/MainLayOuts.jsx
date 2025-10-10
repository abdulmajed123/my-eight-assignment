import React from "react";
import { ToastContainer } from "react-toastify";
import NavBar from "../Component/NavBar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Component/Footer";
import LoadingSpinner from "../Pages/LoadingSpinner";

const MainLayOuts = () => {
  const navigation = useNavigation();
  console.log(navigation.state);
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar></NavBar>
      {navigation?.state === "loading" ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <Outlet></Outlet>
      )}
      <Footer></Footer>
      <ToastContainer />
    </div>
  );
};

export default MainLayOuts;
