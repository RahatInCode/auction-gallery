import {
  createBrowserRouter,
  
} from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../components/Home/Home";
import AuctionSection from "../components/auction/AuctionSection";
import CategoriesPage from "../components/categories/Categories";


export const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    children: [
      {
        path: "",
        Component: Home,
      },
      {
        path: "auctionsection",
        Component:AuctionSection
      },
      {
        path:"categories",
        Component:<CategoriesPage />
      }
    ],
  },
]);