import { Download, Link, Star } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";

const CompanyCard = ({ data }) => {
  const { image, companyName, title, downloads, ratingAvg, id } = data;

  const navigate = useNavigate();

  const handleCard = () => {
    navigate(`/company-details/${id}`);
  };
  return (
    <div>
      <div onClick={handleCard} className="bg-white rounded-xl p-3">
        <div className="bg-gray-400 rounded-2xl">
          <img className="w-full h-64 p-1 rounded-2xl" src={image} alt="" />
        </div>
        <h2 className="text-xl font-bold mt-3">{title}</h2>
        <p className="font-semibold">{companyName}</p>
        <div className="flex justify-between items-center mt-6 mb-3  ">
          <p className="flex items-center gap-2 btn text-[#00d390]">
            <Download className="w-5" />
            {downloads}
          </p>
          <p className="flex items-center gap-1 text-[#ff8811]">
            <Star /> {ratingAvg}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;
