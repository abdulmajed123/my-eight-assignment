import React from "react";
import { Link } from "react-router";
import playStore from "../assets/images/playStore.png";
import appStore from "../assets/images/appStore.png";
import hero from "../assets/images/hero.png";

const Home = () => {
  return (
    <div>
      <div>
        <h2 className="text-5xl font-bold  text-center">
          We Build <br />
          <span className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent">
            Productive{" "}
          </span>
          Apps
        </h2>
        <p className="text-xl text-[#627382] text-center mt-3">
          AtHERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="flex justify-center items-center gap-2 mt-5">
          <Link to="https://play.google.com/" className="btn  ">
            <img src={playStore} className="w-6 h-6" />
            Google Play
          </Link>
          <Link to="https://play.google.com/store/apps" className="btn ">
            <img src={appStore} className="w-6 h-6" />
            App Store
          </Link>
        </div>
        <div className="mt-10">
          <img src={hero} alt="hero" className="mx-auto w-[600px]" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-center ">
            Trusted by Millions, Built for You
          </h1>
          <div className="flex justify-between items-center w-104 mx-auto">
            <p>Total Downloads</p>
            <p>Total Reviews</p>
            <p>Active Apps</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
