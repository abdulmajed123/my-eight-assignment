import { Download, Star } from "lucide-react";
import React, { useEffect, useState } from "react";

const Installation = () => {
  const [install, setInstall] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("install"));
    if (savedList) setInstall(savedList);
  }, []);

  const sortItem = () => {
    if (sortOrder === "download-asc") {
      return [...install].sort((a, b) => a.downloads - b.downloads);
    }
  };
  return (
    <div className="px-10">
      <div className="p-7">
        <h2 className="text-4xl font-bold text-center">Your Installed Apps</h2>
        <p className="text-lg text-center font-md text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center px-2  ">
        <h1 className="text-2xl font-bold">({install.length}) App Found</h1>
        <label className="form-control">
          <select
            className="select seleced-bordered"
            value={sortOrder}
            onChange={(p) => setSortOrder(p.target.value)}
          >
            <option value="none">Sort by Download</option>
            <option value="download-asc">High-Low</option>
            <option value="download-dsc">Low-High</option>
          </select>
        </label>
      </div>
      {install.map((p) => (
        <div className="flex justify-between items-center bg-white mt-5 rounded-2xl px-5 py-2">
          <div className="flex items-center gap-10">
            <figure>
              <img
                className="w-40 h-40 md:w-64 md:h-64 bg-gray-400 p-1 rounded-xl"
                src={p.image}
                alt=""
              />
            </figure>
            <div className="">
              <h2 className="text-2xl font-semibold text-[#001931]">
                {p.companyName}
              </h2>
              <div className="flex items-center gap-10 mt-5">
                <p className="flex items-center gap-1 text-[#00d390] font-semibold">
                  {" "}
                  <Download />
                  {p.downloads}
                </p>
                <p className="flex items-center gap-1 text-[#ff8811] font-semibold">
                  {" "}
                  <Star />
                  {p.ratingAvg}
                </p>
              </div>
            </div>
          </div>
          <div>
            <button className="btn bg-[#00d390] text-xl text-white p-2">
              Uninstall
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Installation;
