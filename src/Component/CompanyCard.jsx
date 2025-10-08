import { Download } from "lucide-react";
import React from "react";

const CompanyCard = ({ data }) => {
  const { image, companyName, title, downloads, ratingAvg } = data;
  return (
    <div className="bg-white rounded-xl p-3">
      <div className="bg-gray-400 rounded-2xl">
        <img className="w-full h-64 p-1 rounded-2xl" src={image} alt="" />
      </div>
      <h2 className="text-xl font-bold mt-3">{companyName}</h2>
      <p className="font-semibold">{title}</p>
      <div className="flex justify-between items-center mt-6 mb-3  ">
        <p className="flex items-center gap-2 btn text-[#00d390]">
          <Download className="w-5" />
          {downloads}
        </p>
        <p>{ratingAvg}</p>
      </div>
    </div>
  );
};

export default CompanyCard;
