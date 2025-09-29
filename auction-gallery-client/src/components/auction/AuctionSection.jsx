import React, { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { toast } from "react-hot-toast";

const AuctionSection = () => {
  const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("/items.json")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  const toggleFavorite = (item) => {
    const isFav = favorites.find((fav) => fav.title === item.title);
    if (isFav) {
      setFavorites(favorites.filter((fav) => fav.title !== item.title));
      toast.error("Removed from favorites");
    } else {
      setFavorites([...favorites, item]);
      toast.success("Added to favorites");
    }
  };

  const removeFavorite = (title) => {
    setFavorites(favorites.filter((item) => item.title !== title));
    toast.error("Removed from favorites");
  };

  const totalBidAmount = favorites.reduce(
    (sum, item) => sum + item.currentBid,
    0
  );

  return (
    <div className="min-h-screen bg-white p-6 font-sans" style={{ backgroundColor: "#ebf0f5" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Live Auctions
          </h1>
          <p className="text-gray-500 text-base max-w-xl">
            Browse our collection of rare and vintage items. Bid before time
            runs out. Favorite your top picks and stay in control.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/*Auction Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const isFavorite = favorites.some(
                (fav) => fav.title === item.title
              );
              return (
                <div
                  key={item.title}
                  className="flex items-center bg-gray-50 shadow-sm hover:shadow-md transition duration-200 rounded-xl p-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="ml-4 flex-1">
                    <h2 className="text-lg font-semibold text-gray-800">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Current Bid: ${item.currentBid} | {item.timeLeft} Left
                    </p>
                  </div>
                  <button
  onClick={() => toggleFavorite(item)}
  disabled={isFavorite}
  className={`text-xl transition hover:scale-110 ${
    isFavorite ? "cursor-not-allowed opacity-50" : "text-blue-500"
  }`}
>
  {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
</button>

                </div>
              );
            })}
          </div>

          {/* Favorite Items */}
          <div className="bg-gray-100 shadow-sm p-4 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaHeart className="text-red-500" /> Favorite Items
            </h3>

            {favorites.length === 0 ? (
              <p className="text-gray-500">No favorites yet</p>
            ) : (
              <ul className="space-y-3">
                {favorites.map((fav) => (
                  <li
                    key={fav.title}
                    className="bg-white rounded-lg p-3 shadow flex justify-between items-start"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm">
                        {fav.title}
                      </h4>
                      <p className="text-gray-500 text-xs">
                        Bid: ${fav.currentBid} | {fav.timeLeft}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFavorite(fav.title)}
                      className="text-red-500 hover:scale-110 transition text-xl"
                    >
                      <IoClose />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 border-t pt-3">
              <p className="text-gray-800 font-medium">
                Total bids Amount: ${totalBidAmount.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionSection;