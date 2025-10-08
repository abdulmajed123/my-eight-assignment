import axios from "axios";
import { useEffect, useState } from "react";

const useCompanyData = () => {
  const [companyData, setCompanyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios("../companyData.json")
      .then((data) => setCompanyData(data.data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { companyData, loading, error };
};
export default useCompanyData;
