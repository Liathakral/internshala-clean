import React from "react";
import search from "../assets/search.svg";
import shoppingbag from "../assets/shoppingbag.svg";
import { IoIosArrowForward } from "react-icons/io";
import storeHeaderBg from "../assets/storeHeaderBg.png";
import skin from "../assets/skin.svg";
import hair from "../assets/hair.svg";
import bones from "../assets/bones.svg";
import all from "../assets/all.svg";
import immunity from "../assets/Medical Shield.svg";
import Digestion from "../assets/digestion.svg";
const categories = [
  { name: "All", icon: all },
  { name: "Hair", icon: hair },
  { name: "Skin", icon: skin },
  { name: "Digestion", icon: Digestion },
  { name: "Bones", icon: bones },
  { name: "Immunity", icon: immunity },
  { name: "More", icon: <IoIosArrowForward /> },
];
export default function StoreHeader() {
  return (
    <div className=" w-screen   ">
      <div
        className=" w-full   pb-5  "
        style={{
          backgroundImage: `url(${storeHeaderBg})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="text-center pt-10 pb-10 text-2xl font-semibold text-gray-800">
          Store
        </div>
        <div className="flex justify-center items-center mt-4 px-3">
          <div className="flex items-center bg-white rounded-md  px-4 py-2 w-full max-w-lg">
            <img alt="" src={search} className="size-4 mr-2" />
            <input
              type="text"
              placeholder="Search for Kuntal Care"
              className="flex-grow outline-none bg-transparent placeholder-black placeholder:text-xs"
            />
          </div>
          <div className="ml-4 bg-white p-2 rounded-md shadow-md">
            <img alt="" src={shoppingbag} className="size-6" />{" "}
          </div>
        </div>
      </div>
      <div className="bg-[#fff6dc] mt-6 py-4 flex justify-center gap-6 overflow-x-auto px-4">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="flex flex-col items-center text-sm text-gray-700 min-w-[80px]"
          >
            <div className="bg-white rounded-full shadow-sm p-2">
              <div className="bg-[#E0E8E2] w-14 h-14 flex items-center justify-center rounded-full">
                {cat.name !== "More" && (
                  <img alt="" src={cat.icon} className="w-8 h-8" />
                )}
                {cat.name === "More" && (
                  <IoIosArrowForward className="w-5 h-5" />
                )}
              </div>
            </div>
            <div className="mt-2 text-center">{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
