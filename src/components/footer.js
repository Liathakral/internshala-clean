import React from 'react';
import { FaFacebookF } from 'react-icons/fa';
import { CiYoutube } from "react-icons/ci";
import { FaTwitter } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { RiPinterestLine } from "react-icons/ri";
const icons=[
  FaFacebookF,
  CiYoutube,
  FaTwitter,
  CiLinkedin,
  RiPinterestLine
]
export default function Footer() {
return(
<footer className="bg-[#dfe7dd] py-10 px-6 text-left   text-[#1f2e1f] justify-start  text-sm">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    {}
    <div>
      <h4 className="font-semibold text-heading mb-2">Get in touch</h4>
      <p className="mb-1">support@amrutam.global</p>
      <p className="mb-1">
        Amrutam Pharmaceuticals Pvt Ltd.,<br />
        chitragupt ganj, Nai Sadak, Lashkar,<br />
        Gwalior – 474001
      </p>
      <p className="mb-4">+91 9713171999</p>
      {}
      <div className="flex space-x-3 mt-2">
      {icons.map((Icon, idx) => (
        <div
          key={idx}
          className="w-8 h-8 bg-heading text-white rounded-full flex items-center justify-center hover:bg-black transition"
        >
          <Icon className="text-white text-sm" />
        </div>
      ))}
    </div>
    </div>
    {}
    <div>
      <h4 className="font-semibold text-heading mb-2">Information</h4>
      <ul className="space-y-1">
        {[
          'About Us',
          'Terms and Conditions',
          'Privacy Policy',
          'Privacy Policy for Mobile Apps',
          'Shipping, return and cancellation Policy',
          'International Delivery',
          'For Businesses, Hotels, and Resorts',
        ].map((item, idx) => (
          <li key={idx}>
            <a href="#shop" className="hover:underline text-[#1f2e1f]">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
    {}
    <div className=' pr-20'>
      <h4 className="font-semibold  mb-2">Subscribe to our Newsletter and join Amrutam Family today!</h4>
      <form className="flex mt-4 w-[90%]">
        <input
          type="email"
          placeholder="Your Email Address"
          className="px-4 py-2 w-full border placeholder:text-[10px] text-center  bg-transparent placeholder:text-black border-black rounded-l-full outline-none"
        />
        <button
          type="submit"
          className="bg-black font-bold text-white px-4 py-2 rounded-r-full hover:bg-[#333]"
        >
          Subscribe
        </button>
      </form>
    </div>
  </div>
</footer>
)}