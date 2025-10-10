import React from "react";
import errorImg from "../assets/images/error-404.png";
import { Link, NavLink, useRouteError } from "react-router";
import NavBar from "../Component/NavBar";

const ErrorPage = () => {
  // const error = useRouteError();
  return (
    <>
      {/* <NavBar></NavBar> */}

      <div className="flex flex-col justify-center items-center">
        <img src={errorImg} alt="" />
        <h2 className="text-6xl font-bold">Oops, page not found!</h2>
        <p className="text-xl text-gray-400 mt-3">
          The page you are looking for is not available.
        </p>
        <NavLink
          to="/"
          className="btn text-white text-lg  bg-gradient-to-r from-[#632ee3] to-[#9f62f2] mt-3 mb-10"
        >
          Go Back!
        </NavLink>
      </div>
      {/* <Footer></Footer> */}
    </>
  );
};

export default ErrorPage;
