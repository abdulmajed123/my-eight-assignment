import React from "react";
import { PacmanLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center  h-[calc(100vh-150px)]">
      <PacmanLoader color={"purple"} size={30} />
    </div>
  );
};

export default LoadingSpinner;
