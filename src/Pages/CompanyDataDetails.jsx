import React, { useState } from "react";
import { useParams } from "react-router";
import useCompanyData from "../Hooks/useCompanyData";
import downloadImg from "../assets/images/icon-downloads.png";
import ratingImg from "../assets/images/icon-ratings.png";
import reviewImg from "../assets/images/icon-review.png";

const CompanyDataDetails = () => {
  // const [clickButton, setClickButton] = useState("initial text");
  const { id } = useParams();
  const { companyData, loading, error } = useCompanyData();
  const singleData = companyData.find((p) => String(p.id) === id);

  if (loading) return <p>Loading....</p>;

  const {
    image,
    title,
    companyName,
    downloads,
    ratingAvg,
    reviews,
    description,
  } = singleData;

  const handleInstallBtn = () => {
    const existingList = JSON.parse(localStorage.getItem("install"));
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === singleData.id);
      if (isDuplicate) return alert("Sorry vai");
      updateList = [...existingList, singleData];
    } else {
      updateList.push(singleData);
    }
    localStorage.setItem("install", JSON.stringify(updateList));
  };
  return (
    <div className="px-10 mt-10">
      <div className="card card-side flex flex-col md:flex-row shadow-sm gap-10">
        <figure>
          <img className="w-96" src={image} alt="Movie" />
        </figure>
        <div className="card-side">
          <h2 className=" text-4xl font-bold">{companyName}</h2>
          <p className="text-2xl font-semibold text-gray-400">{title}</p>
          <div className="border-b-2 border-gray-400 w-full mt-10 "></div>
          <div className="flex items-center gap-20 mt-10">
            <div>
              <img src={downloadImg} alt="image" />
              <p className="text-xl  text-[#001931]">Downloads</p>
              <p className="text-3xl font-bold">{downloads}</p>
            </div>
            <div>
              <img src={ratingImg} alt="image" />
              <p className="text-xl  text-[#001931]">Average Ratings</p>
              <p className="text-3xl font-bold">{ratingAvg}</p>
            </div>
            <div>
              <img src={reviewImg} alt="image" />
              <p className="text-xl  text-[#001931]">Total Reviews</p>
              <p className="text-3xl font-bold">{reviews}</p>
            </div>
          </div>
          <div className="card-actions justify-start">
            <button
              onClick={handleInstallBtn}
              className="btn  bg-[#00d390] text-xl text-semibold text-white mt-10 mb-5"
            >
              Install Now
            </button>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <p className="text-xl font-semibold text-gray-500">
          <span className="text-2xl text-black font-bold">Description:</span>
          {description}
        </p>
      </div>
    </div>
  );
};

export default CompanyDataDetails;
