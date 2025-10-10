import React from "react";
import { NavLink } from "react-router";

import logo from "../assets/images/logo.png";
import gitHub from "../assets/images/gitHub.png";

const NavBar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-purple-600 underline"
      : "text-gray-700 hover:text-purple-600";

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
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/app">Apps</NavLink>
            </li>
            <li>
              <NavLink to="/installation">Installation</NavLink>
            </li>
          </ul>
        </div>
        <div className="flex items-center">
          <img src={logo} alt="logo" className="w-8 h-8" />
          <NavLink
            to="/"
            className=" text-xl font-bold bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent"
          >
            HERO.IO
          </NavLink>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/app" className={linkClass}>
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink to="/installation" className={linkClass}>
              Installation
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <NavLink
          to="https://github.com/"
          className="btn text-lg font-semibold  bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white"
        >
          <img src={gitHub} alt="gitHub" />
          Contribute
        </NavLink>
      </div>
    </div>
  );
};

export default NavBar;
