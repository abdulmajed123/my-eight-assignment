import React from "react";
import { Link } from "react-router";
import logo from "../assets/images/logo.png";
import gitHub from "../assets/images/gitHub.png";

const NavBar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/app">Apps</Link>
            </li>
            <li>
              <Link to="/installation">Installation</Link>
            </li>
          </ul>
        </div>
        <div className="flex items-center">
          <img src={logo} alt="logo" className="w-8 h-8" />
          <Link
            to="/"
            className=" text-xl font-bold bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent"
          >
            HERO.IO
          </Link>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/" className="font-bold">
              Home
            </Link>
          </li>
          <li>
            <Link to="/app" className="font-bold">
              Apps
            </Link>
          </li>
          <li>
            <Link to="/installation" className="font-bold">
              Installation
            </Link>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <Link
          to="https://github.com/"
          className="btn text-lg font-semibold  bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white"
        >
          <img src={gitHub} alt="gitHub" />
          Contribute
        </Link>
      </div>
    </div>
  );
};

export default NavBar;
