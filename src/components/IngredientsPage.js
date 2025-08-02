import React from "react";
import { IoIosArrowBack } from "react-icons/io";
import product from "../assets/images/product1.png";
import gokhru from "../assets/gokhru.png";
import { useNavigate } from "react-router-dom";
export default function IngredientDetailPage() {
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate(-1);
  };
  return (
    <div className="min-h-screen bg-background px-4 sm:px-8 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <button
            onClick={() => handleBackClick()}
            className=" cursor-pointer border border-heading mb-5 text-heading px-4 shadow-md py-2 flex items-center rounded-md gap-3"
          >
            {" "}
            <IoIosArrowBack size={20} color="#3A643B" />
            Back
          </button>
          <img
            src={gokhru}
            alt="Gokhru"
            width={300}
            height={300}
            className="rounded-lg"
          />
          <h2 className="mt-6 text-3xl font-bold flex items-center text-green-900">
            {" "}
            Gokhru
          </h2>
          <p className="mt-4 text-gray-700 max-w-lg">
            Also known as Tribulus, it's used to prevent infections and manage diabetes. It's known for its potential to boost testosterone levels and improve reproductive health
          </p>
        </div>
        {}
        <div>
          <h3 className="text-xl font-normal text-black 0 mb-4">
            Products with <span className=" font-semibold">“Gokhru”</span> as primary ingredient
          </h3>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex relative text-left  p-4 gap-4 hover:shadow-md transition"
              >
                <img
                  src={product}
                  alt="Product"
                  className="rounded-xl w-44 h-44 object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-[#2E2F2E]">
                    ImmunityCare | Certified Shampoo (Entirely Natural...){" "}
                    {}
                  </h4>
                  <p className="text-[#2E2F2E] mt-1">₹649.00</p>
                </div>
                <button className="text-white bottom-0 right-0 w-8 h-8 text-center absolute  bg-heading rounded-md text-[40px] font-thin flex justify-center  items-center  hover:text-green-900 ">
                  <span className=" pb-2"> +</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
