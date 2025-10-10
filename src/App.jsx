import { useState } from "react";
import "./App.css";
import CompanyCard from "./Component/CompanyCard";
import useCompanyData from "./Hooks/useCompanyData";
import appErrorImg from "./assets/images/App-Error.png";
import { FadeLoader } from "react-spinners";

function App() {
  const { companyData } = useCompanyData();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  if (loading) return <FadeLoader></FadeLoader>;

  const handleSearch = (e) => {
    setLoading(true);
    const value = e.target.value;
    setSearch(value);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const term = search.trim().toLocaleLowerCase();
  const searchApp = term
    ? companyData.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : companyData;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-200px)]">
        {/* <span className="loading loading-spinner loading-lg text-primary"></span> */}
        <FadeLoader></FadeLoader>
      </div>
    );
  }

  if (!searchApp.length)
    return (
      <div className="flex flex-col justify-center items-center py-10">
        <img className="w-80 h-80 mx-auto" src={appErrorImg} alt="" />
        <p className="text-4xl font-bold">OPPS!! APP NOT FOUND</p>
        <p className="text-xl text-gray-400">
          The App you are requesting is not found on our system. Please try
          another app.
        </p>
      </div>
    );

  return (
    <>
      <div className="mt-10">
        <h2 className="text-4xl font-bold text-center">Our All Applications</h2>
        <p className="text-lg text-center text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex justify-between py-5 items-center px-10 mt-5">
        <h1 className="text-4xl text-[#001931] font-semibold">
          ({searchApp.length}) Products Found.
        </h1>
        <label className="input">
          <input
            value={search}
            onChange={handleSearch}
            type="search"
            placeholder="Search Products"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-3 md:px-10">
        {searchApp.map((data) => (
          <CompanyCard key={data.id} data={data}></CompanyCard>
        ))}
      </div>
    </>
  );
}

export default App;
