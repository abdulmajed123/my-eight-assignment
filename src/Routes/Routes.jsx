import { createBrowserRouter } from "react-router";
import MainLayOuts from "../LayOuts/MainLayOuts";
import App from "../App";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import Installation from "../Pages/Installation";
import CompanyDataDetails from "../Pages/CompanyDataDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOuts></MainLayOuts>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/app",
        element: <App></App>,
      },
      {
        path: "/installation",
        element: <Installation></Installation>,
      },
      {
        path: "/company-details/:id",
        element: <CompanyDataDetails></CompanyDataDetails>,
      },
    ],
  },
]);

export default router;
