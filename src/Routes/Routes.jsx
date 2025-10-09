import { createBrowserRouter } from "react-router";
import MainLayOuts from "../LayOuts/MainLayOuts";
import App from "../App";
import Home from "../Pages/Home";
import Installation from "../Pages/Installation";
import CompanyDataDetails from "../Pages/CompanyDataDetails";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOuts></MainLayOuts>,
    errorElement: <ErrorPage></ErrorPage>,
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
  // {
  //   path: "*",
  //   element: <ErrorPage></ErrorPage>,
  // },
]);

export default router;
