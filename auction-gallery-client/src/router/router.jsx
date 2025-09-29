import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../components/Home/Home";
import AuctionSection from "../components/auction/AuctionSection";
import CategoriesPage from "../components/categories/Categories";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // ✅ must use element
    children: [
      {
        index: true, // ✅ same as path: ""
        element: <Home />,
      },
      {
        path: "auctionsection",
        element: <AuctionSection />,
      },
      {
        path: "categories",
        element: <CategoriesPage />, // ✅ fixed
      },
    ],
  },
]);
