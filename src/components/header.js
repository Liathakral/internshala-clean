import { useState } from "react";
import { PhoneCallIcon } from "lucide-react";
import balanceicon from "../assets/balance.svg";
import carticon from "../assets/cart.svg";
import notificationicon from "../assets/noti.svg";
import { useNavigate } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
const navigate = useNavigate();
const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const handleLogoClick = () => {
    navigate("/UserDashboard");
  };
  return (
    <div className="w-full">
      {}
      <div className="bg-[#2d2926] text-white text-center py-2 px-4 flex justify-center items-center">
        <p className="text-sm mr-4">Your first 5 minutes instant call is free.</p>
        <button className="flex items-center bg-[#3b5e3b] hover:bg-[#2f4f2f] text-white text-sm font-medium px-4 py-2 rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-4 h-4 mr-2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 6.75v10.5a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V6.75m-19.5 0L12 13.5l9.75-6.75"
            />
          </svg>
          Try Instant Free Call Now
        </button>
      </div>

      {}
    {}
<div className="bg-background text-heading py-4 px-6 flex justify-between items-center ">
  {}
  <div className="flex-1 flex gap-2 items-center text-nowrap text-sm font-medium">
    <PhoneCallIcon size="13px" color="#3A643B" />
    +91 9826352321
  </div>

  {}
  <div className="flex-1 flex  flex-col items-center justify-center text-center">
    <div className="text-[24px] tracking-widest font-bold">AMRUTAM</div>
    <div className="hidden md:flex space-x-6 mt-10 text-[16px] text-nowrap font-semibold">
        <Link to="/" className={isActive("/") ? "underline text-green-700" : "hover:underline"}>
          Home
        </Link>
        <Link to="/doctors" className={isActive("/doctors") ? "underline text-green-700" : "hover:underline"}>
          Find Doctors
        </Link>
        <Link to="/lab-tests" className={isActive("/lab-tests") ? "underline text-green-700" : "hover:underline"}>
          Lab Tests
        </Link>
        <Link to="/shop" className={isActive("/shop") ? "underline text-green-700" : "hover:underline"}>
          Shop
        </Link>
        <Link to="/forum" className={isActive("/forum") ? "underline text-green-700" : "hover:underline"}>
          Forum
        </Link>
        <Link to="/about" className={isActive("/about") ? "underline text-green-700" : "hover:underline"}>
          About Us
        </Link>
      </div>

  </div>

  {}
  
  <div className="flex-1  flex pt-[4.6rem] items-center  pl-20 space-x-4">
     
    <div className=" relative hidden md:block">
      <div className="w-8 h-8 bg-iconbackground rounded-full flex items-center justify-center"><img alt="" src={balanceicon}  className=" size-5"/></div>
      <span className="absolute top-0 right-0 bg-green-700 text-white text-[10px] rounded-full px-1">₹2</span>
    </div>

    <div className="relative hidden md:block">
      <div className="w-8 h-8 bg-iconbackground rounded-full flex items-center justify-center"><img alt="" src={carticon}  className=" size-5"/></div>
      <span className="absolute top-0 right-0 bg-green-700 text-white text-[10px] rounded-full px-1">1</span>
    </div>

      <div className="w-8 h-8 hidden bg-iconbackground rounded-full md:flex items-center justify-center"><img alt="" src={notificationicon}  className=" size-5"/></div>
      <div onClick={()=>handleLogoClick()} className="w-8 h-8 hidden bg-iconbackground rounded-full md:flex items-center justify-center cursor-pointer"><FiUser className=" size-5"/></div>
   
    {}
    <button
      className="md:hidden -mt-20  text-end w-[100%]"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      <span className="text-3xl">☰</span>
    </button>
  </div>
</div>


      {}
      {menuOpen && (
        <div className="md:hidden bg-[#fcf7ea] px-6 py-4 text-[#2d4d33] text-[16px] font-medium space-y-2">
          <Link to="/" className="block hover:underline" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/doctors" className="block hover:underline" onClick={() => setMenuOpen(false)}>Find Doctors</Link>
          <Link to="/lab-tests" className="block hover:underline" onClick={() => setMenuOpen(false)}>Lab Tests</Link>
          <Link to="/shop" className="block hover:underline" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/forum" className="block hover:underline" onClick={() => setMenuOpen(false)}>Forum</Link>
          <Link to="/about" className="block hover:underline" onClick={() => setMenuOpen(false)}>About Us</Link>
        </div>
      )}
    </div>
  );
}
