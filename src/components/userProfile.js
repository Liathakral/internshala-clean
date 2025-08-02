import React from "react";
import {  MoreVertical } from "lucide-react";
import adminlogo from "../assets/admin logo.svg";
import priyasingh from "../assets/PriyaSIngh.svg";
import like from "../assets/Like.svg";
import comment from "../assets/comment.svg";
import save from "../assets/save.svg";
import { useState } from "react";
const baseQuestions = new Array(3).fill({
  user: "Anonymous",
  time: "5 days ago",
  question: "Can Ayurveda help with stress and mental health issues?",
  details: "Explores benefits of traditional Ayurvedic practices...",
  answer: {
    user: "Dr. Mathew Adams",
    time: "5 days ago",
    text: "Ans. Ayurveda offers holistic approaches like herbal remedies, lifestyle adjustments, and relaxation techniques to alleviate stress and support mental well-being. It emphasizes personalized care and natural methods to address the root causes of mental health challenges, promoting balance and harmony in mind and body.",
  },
});
const SavedPostsPage = () => {
  const [questions] = useState(baseQuestions);
  return (
    <div className="w-full min-h-screen  bg-gray-100 px-4 py-8 md:px-12 lg:px-24">
      <div className="flex  flex-col lg:flex-row gap-8">
        {}
        <aside className="w-full h-auto  lg:max-w-[280px] bg-white rounded-xl  shadow-sm p-6">
          <div className="flex flex-col space-y-2 font-poppins items-center text-center mb-6">
            <img
              src={priyasingh}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            <h2 className="mt-3 text-lg font-semibold text-heading">
              Priya Singhal
            </h2>
            <p className="text-sm text-[#666666]">24th July, 1999, 25 years</p>
            <p className="text-sm text-[#666666]">New Delhi, India</p>
          </div>
          <nav className="space-y-3 font-medium text-[#848484] font-poppins divide-[#E0E0E0] divide-y r">
            {[
              "Dashboard",
              "Appointments",
              "My Wallet",
              "My Chats",
              "My Orders",
              "Saved Posts",
            ].map((item, index) => (
              <button
                key={index}
                className={`w-full text-left px-4 pt-5 pb-4  ${
                  item === "Saved Posts"
                    ? "text-heading font-semibold "
                    : "hover:bg-gray-100 "
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>
        {}
        <main className=" bg-white rounded-3xl max-h-[100vh] overflow-hidden flex-1  ">
          <h1 className="text-xl   p-4 w-full h-16 flex  text-start text-heading bg-[#F7FCFA] font-semibold  ">
            Saved Posts
          </h1>
          {}
          <div className="divide-y-2 divide-[#E0E0E0]  border-t px-6 pb-10 pt-4 border-b overflow-y-scroll h-[100vh] ">
            {questions.map((q, i) => (
              <div key={i} className="py-6 text-left">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img
                      src={adminlogo}
                      alt="avatar"
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-semibold w-[80%]">{q.user}</p>
                      <p className="text-xs text-gray-500">{q.time}</p>
                    </div>
                  </div>
                  <MoreVertical className="w-4 h-4 text-gray-500" />
                </div>
                <h3 className="mt-3 text-base font-medium">
                  Question: {q.question}
                </h3>
                <p className="text-sm text-gray-700 w-[80%] mt-1">
                  {q.details}
                </p>
                <div className="text-sm text-gray-600 mt-2">
                  Replies • 10 reply
                  <span className="float-right text-green-700 font-medium cursor-pointer">
                    View All 9 Replies
                  </span>
                </div>
                {}
                <div className="bg-[#F3FAF1] rounded-lg px-4 ml-28 py-3 mt-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-semibold text-green-900">
                        {q.answer.user}
                      </p>
                      <p className="text-xs text-gray-500">{q.answer.time}</p>
                    </div>
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </div>
                  <p className="mt-2 text-sm text-gray-800">
                    <strong>Ans.</strong> {q.answer.text}
                  </p>
                  <div className="flex gap-4 text-xs text-green-700 mt-2">
                    <span className=" gap-2 text-nowrap flex items-center">
                      <img alt="" src={like} className=" w-4" /> 2
                    </span>
                    <span className=" gap-2 text-nowrap flex items-center">
                      <img alt="" src={comment} className=" w-4" /> 2
                    </span>
                  </div>
                </div>
                <div className="divide-y mt-3 ml-28 divide-[#E0E0E0] border-t border-b bg-[#E0E0E0] h-0.5 w-[50%]"></div>
                <div className="flex gap-6 mt-4 mb-5 text-sm ml-28 text-[#8D8D8D]">
                 <span className=" gap-2 text-nowrap flex items-center">
                    <img alt="" src={like} className=" w-4" /> 23 likes
                  </span>
                  <span className=" gap-2 text-nowrap flex items-center">
                    <img alt="" src={comment} className=" w-4" /> 10 Reply
                  </span>
                  <span className=" gap-2 text-nowrap flex items-center">
                    <img alt="" src={save} className=" w-4" /> 3 Saves
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};
export default SavedPostsPage;
