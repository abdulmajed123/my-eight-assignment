import React from "react";
import { Link, NavLink } from "react-router";
import playStore from "../assets/images/playStore.png";
import appStore from "../assets/images/appStore.png";
import hero from "../assets/images/hero.png";
import useCompanyData from "../Hooks/useCompanyData";
import CompanyCard from "../Component/CompanyCard";

const Home = () => {
  const { companyData, loading, error } = useCompanyData();
  const featureCompanyData = companyData.slice(0, 8);
  if (loading)
    return (
      <span className="loading loading-spinner loading-xl flex justify-center items-center py-20 "></span>
    );
  return (
    <div>
      <div className="mt-10">
        <h2 className="text-5xl font-bold  text-center">
          We Build <br />
          <span className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent">
            Productive{" "}
          </span>
          Apps
        </h2>
        <p className="text-xl text-[#627382] text-center md:w-[1000px] mx-auto mt-3">
          AtHERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="flex justify-center items-center gap-2 mt-5">
          <NavLink to="https://play.google.com/" className="btn  ">
            <img src={playStore} className="w-6 h-6" />
            Google Play
          </NavLink>
          <NavLink to="https://www.apple.com/app-store/" className="btn ">
            <img src={appStore} className="w-6 h-6" />
            App Store
          </NavLink>
        </div>
        <div className="mt-10">
          <img src={hero} alt="hero" className="mx-auto md:w-[600px]" />
        </div>
        <div className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] py-10">
          <h1 className="text-4xl text-white font-bold text-center  ">
            Trusted by Millions, Built for You
          </h1>

          <div className="flex flex-col md:flex-row justify-between items-center w-full  mx-w-[400px] gap-5 mx-auto mt-5">
            <div className="mx-auto">
              <p className="text-white text-center">Total Downloads</p>
              <h2 className="text-5xl text-white font-bold text-center mt-5">
                29.6M
              </h2>
              <p className="text-white text-center mt-3">
                21% more than last month
              </p>
            </div>
            <div className="mx-auto">
              <p className="text-white text-center">Total Reviews</p>
              <h2 className="text-5xl text-white font-bold text-center mt-5">
                906K
              </h2>
              <p className="text-white text-center mt-3">
                46% more than last month
              </p>
            </div>
            <div className="mx-auto">
              <p className="text-white text-center">Active Apps</p>
              <h2 className="text-5xl text-white font-bold text-center mt-5">
                132+
              </h2>
              <p className="text-white text-center mt-3">31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-4xl font-bold text-center">Trending Apps</h2>
        <p className="text-lg text-center text-gray-400">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-5 p-3 md:px-10 ">
        {featureCompanyData.map((data) => (
          <CompanyCard key={data.id} data={data}></CompanyCard>
        ))}
      </div>
      <div className="text-center mb-10">
        <NavLink
          to="/app"
          className="btn  bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-lg font-semibold text-white "
        >
          Show All
        </NavLink>
      </div>
    </div>
  );
};

export default Home;
