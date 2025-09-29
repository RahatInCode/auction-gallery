import React from 'react';
import { IoNotificationsSharp } from "react-icons/io5";
import { NavLink } from 'react-router';
import CategoriesPage from './categories/Categories';
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">
          <span className="text-[#003EA4]">Auction</span>{' '}
          <span className="text-[#FFD337]">Gallery</span>
        </a>
      </div>
      <div className="flex-1 justify-center hidden lg:flex">
        <ul className="flex space-x-8 font-medium text-base">
          <NavLink to="/" className="hover:text-[#FFD337] cursor-pointer"><li>Home</li></NavLink>
          <NavLink to="/auctionsection" className="hover:text-[#FFD337] cursor-pointer"><li>Auctions</li></NavLink>
          <NavLink to="/CategoriesPage" className="hover:text-[#FFD337] cursor-pointer">
  <li>Categories</li>
</NavLink>

          <li className="hover:text-[#FFD337] cursor-pointer">How it works</li>
        </ul>
      </div>
      <div className="flex-1 justify-end flex gap-2">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
            <IoNotificationsSharp size={20}/>
              <span className="badge badge-sm indicator-item">8</span>
            </div>
          </div>
          <div tabIndex={0} className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
            <div className="card-body">
              <span className="text-lg font-bold">8 Items</span>
              <span className="text-info">Subtotal: $999</span>
              <div className="card-actions">
                <button className="btn btn-primary btn-block">View cart</button>
              </div>
            </div>
          </div>
        </div>
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li><a>Settings</a></li>
            <li><a>Logout</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
