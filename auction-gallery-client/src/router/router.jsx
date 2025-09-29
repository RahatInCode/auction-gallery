import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../components/Home/Home";
import AuctionSection from "../components/auction/AuctionSection";
import CategoriesPage from "../components/categories/Categories";
import CreateAuctionPage from "../components/create-auction/CreateAuction";
import MyBidsPage from "../components/my-bids/Mybids";
import HowItWorksPage from "../components/howItWorks/HowItWorks";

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
      {
        path: "create-auction",
        element:<CreateAuctionPage />
      },
      {
        path:"my-bids",
        element:<MyBidsPage />
      },
      {
        path: "how-it-works",
        element:<HowItWorksPage />
      }
    ],
  },
]);
