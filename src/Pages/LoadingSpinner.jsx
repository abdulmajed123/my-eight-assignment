import React from "react";
import { FadeLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center  h-[calc(100vh-150px)]">
      <FadeLoader />
    </div>
  );
};

export default LoadingSpinner;
