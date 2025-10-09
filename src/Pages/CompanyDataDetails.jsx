import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import useCompanyData from "../Hooks/useCompanyData";
import downloadImg from "../assets/images/icon-downloads.png";
import ratingImg from "../assets/images/icon-ratings.png";
import reviewImg from "../assets/images/icon-review.png";
import { toast } from "react-toastify";
import appErrorImg from "../assets/images/App-Error.png";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CircleAlert } from "lucide-react";

const CompanyDataDetails = () => {
  // const [clickButton, setClickButton] = useState("initial text");
  const [clicked, setClicked] = useState(false);
  const { id } = useParams();
  const { companyData, loading, error } = useCompanyData();
  const singleData = companyData.find((p) => String(p.id) === id);
  if (!singleData) {
    return (
      <div className="flex flex-col justify-center items-center py-10">
        <CircleAlert className="w-50 h-50 text-red-500" />
        <p className="text-4xl font-bold text-center">App Is Not Found</p>
        <p className="text-xl font-medium text-gray-400 text-center">
          The app you are looking for does not exist or has been removed
        </p>
        <Link
          to="/app"
          className="btn  bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-lg font-semibold text-white mt-3"
        >
          Go Back
        </Link>
      </div>
    );
  }

  if (loading) return <p>Loading....</p>;
  const {
    image,
    developer,
    companyName,
    downloads,
    ratingAvg,
    reviews,
    description,
    size,
  } = singleData;

  const handleInstallBtn = () => {
    toast.success(`${companyName} Installed Successfully! `);
    const existingList = JSON.parse(localStorage.getItem("install"));
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === singleData.id);
      setClicked(true);
      if (isDuplicate) {
        return;
      }

      updateList = [...existingList, singleData];
    } else {
      updateList.push(singleData);
    }
    localStorage.setItem("install", JSON.stringify(updateList));
    // setClicked(true);
  };

  return (
    <div className="px-10 mt-10">
      <div className="card card-side flex flex-col md:flex-row shadow-sm gap-10">
        <figure>
          <img className="w-96" src={image} alt="Movie" />
        </figure>
        <div className="card-side">
          <h2 className=" text-4xl font-bold">{companyName}</h2>
          <p className="text-xl font-semibold text-gray-400">
            Developed by{" "}
            <span className=" text-xl font-bold bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent">
              {" "}
              {developer}
            </span>
          </p>
          <div className="border-b-2 border-gray-400 w-full mt-10 "></div>
          <div className="flex items-center gap-10 md:20 mt-10">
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
              // disabled={clicked}
              className="btn  bg-[#00d390] text-xl text-semibold text-white mt-10 mb-5"
            >
              {clicked ? "Installed" : `Install Now (${size}) MB`}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={singleData.ratings} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Bar dataKey="count" fill="#ff8811" />
          </BarChart>
        </ResponsiveContainer>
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
