import { Download, Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import appErrorImg from "../assets/images/App-Error.png";
import { Link } from "react-router";
import { toast } from "react-toastify";

const Installation = () => {
  const [install, setInstall] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("install"));
    if (savedList) setInstall(savedList);
  }, []);

  if (!install.length)
    return (
      <div className="flex flex-col justify-center items-center py-50">
        <p className=" text-2xl md:text-4xl  font-bold text-center">
          No Installed Apps Found
        </p>
        <Link
          to="/app"
          className="btn text-white text-lg  bg-gradient-to-r from-[#632ee3] to-[#9f62f2] mt-3 mb-10"
        >
          Go Back!
        </Link>
      </div>
    );

  const sortItem = () => {
    if (sortOrder === "download-dsc") {
      return [...install].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "download-asc") {
      return [...install].sort((a, b) => b.downloads - a.downloads);
    } else {
      return install;
    }
  };

  const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("install"));
    let updateList = existingList.filter((p) => p.id !== id);
    setInstall(updateList);
    if (updateList) toast.success("Unstalled from your Device");
    localStorage.setItem("install", JSON.stringify(updateList));
  };
  return (
    <div className="p-2 md:px-10">
      <div className="p-7">
        <h2 className="text-4xl font-bold text-center">Your Installed Apps</h2>
        <p className="text-lg text-center font-md text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center px-2  ">
        <h1 className="text-2xl font-bold">({install.length}) App Found</h1>
        <label className=" form-control w-full max-w-sm">
          <select
            className="select seleced-bordered"
            value={sortOrder}
            onChange={(p) => setSortOrder(p.target.value)}
          >
            <option value="none">Sort by Download</option>
            <option value="download-dsc">Low-High</option>
            <option value="download-asc">High-Low</option>
          </select>
        </label>
      </div>
      {sortItem().map((p) => (
        <div
          key={p.id}
          className="flex justify-between items-center bg-white mt-5 rounded-2xl p-1 md:px-5 py-2"
        >
          <div className="flex items-center gap-2 md:gap-10">
            <figure>
              <img
                className="w-20 h-20 md:w-64 md:h-64 bg-gray-400 p-1 rounded-xl"
                src={p.image}
                alt=""
              />
            </figure>
            <div className="">
              <h2 className="md:text-3xl font-semibold text-[#001931]">
                {p.companyName}
              </h2>
              <div className="flex items-center gap-2 md:gap-10 mt-2 mt:mt-5">
                <p className="flex items-center md:text-2xl gap-1 text-[#00d390] md:font-semibold">
                  {" "}
                  <Download />
                  {p.downloads}
                </p>
                <p className="flex items-center md:text-2xl gap-1 text-[#ff8811] md:font-semibold">
                  {" "}
                  <Star />
                  {p.ratingAvg}
                </p>
                <p className="text-[#627382] md:text-2xl md:font-semibold">
                  {p.size}MB
                </p>
              </div>
            </div>
          </div>
          <div>
            <button
              onClick={() => handleRemove(p.id)}
              className="btn bg-[#00d390] md:text-2xl text-white md:p-2"
            >
              Uninstall
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Installation;
