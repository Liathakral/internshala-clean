import React, { useState } from "react";
import { Search, MoreVertical } from "lucide-react";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { CiMenuBurger } from "react-icons/ci";
import forumpage from "../assets/forumpage.png";
import adminlogo from "../assets/admin logo.svg";
import priyasingh from "../assets/PriyaSIngh.svg";
import like from "../assets/Like.svg";
import comment from "../assets/comment.svg";
import save from "../assets/save.svg";
import { GoDeviceCameraVideo } from "react-icons/go";
import { HiOutlinePhoto } from "react-icons/hi2";
import { IoDocumentTextOutline } from "react-icons/io5";
const baseQuestions = new Array(3).fill({
  user: "Anonymous",
  time: "5 days ago",
  question: "Can Ayurveda help with stress and mental health issues?",
  details:
    " Ayurveda offers holistic approaches like herbal remedies, lifestyle adjustments, and relaxation techniques to alleviate stress and support mental well-being. It emphasizes personalized care and natural methods to address the root causes of mental health challenges, promoting balance and harmony in mind and body.",
  answer: {
    user: "Dr. Mathew Adams",
    time: "5 days ago",
    text: ` Ayurveda offers holistic approaches like herbal remedies, lifestyle adjustments, and relaxation techniques to alleviate stress and support mental well-being. It emphasizes personalized care and natural methods to address the root causes of mental health challenges, promoting balance and harmony in mind and body.`,
  },
});
const ForumComponent = () => {
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [questions, setQuestions] = useState(baseQuestions);
  const handleLoadMore = () => {
    setQuestions((prev) => [...prev, ...baseQuestions]);
  };
  return (
    <>
      {}
      <div className="w-screen h-[300px] flex justify-center items-center">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url(${forumpage})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        ></div>
      </div>
      {}
      <div className="min-h-screen bg-white px-4 py-6 md:px-10">
        <div className="w-full md:w-[50%] px-3 py-5 border rounded-xl border-[#E0E0E0] mx-auto">
          {}
          <div className="mb-6">
            <div className="flex border-b border-[#E0E0E0]">
              <button className="flex-1 text-center py-2 font-semibold text-green-700 border-b-2 border-green-600">
                Questions
              </button>
              <button className="flex-1 text-center py-2 text-gray-400">
                Thoughts
              </button>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-4">
              <div className="flex w-full items-center border border-[#E0E0E0] rounded-md px-3 py-2">
                <Search className="text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full outline-none text-sm bg-transparent"
                />
              </div>
              <button className="px-4 relative py-2 rounded-md border border-[#E0E0E0] text-sm">
                {!showMenu ? (
                  <CiMenuBurger
                    onClick={() => setShowMenu(true)}
                    className="w-4 h-6 text-gray-500"
                  />
                ) : (
                  <button
                    onClick={() => setShowMenu(false)}
                    className="text-gray-600 text-xl float-right"
                  >
                    ×
                  </button>
                )}
                {showMenu && (
                  <div className="  ">
                    <div className="bg-white w-44 shadow-lg rounded-xl  h-[150px] absolute   right-0 top-14 z-50  ">
                      <ul className=" divide-y-2  flex font-nunito text-left flex-col justify-center  divide-[#E0E0E0]  text-gray-700">
                        <li className="p-2">Recent</li>
                        <li className="p-2">Most Liked</li>
                        <li className="p-2">Most Commented</li>
                        <li className="p-2">Oldest</li>
                      </ul>
                    </div>
                  </div>
                )}
              </button>
            </div>
          </div>
          {}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-4">
              <div className="flex w-full md:w-2/3  gap-2 items-center">
                <img alt="" src={priyasingh} className=" w-10" />
                Priya Singh
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="w-full md:w-auto text-nowrap bg-heading text-white px-16 py-2 rounded-xl hover:bg-green-800 text-sm"
              >
                Ask Question
              </button>
            </div>
          </div>
          {}
          <div className="divide-y-2 divide-[#E0E0E0] border-t border-b">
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
                  <MoreVertical className="w-4 h-4 text-black" />
                </div>
                <h3 className="mt-3 text-base font-medium">
                  Question: {q.question}
                </h3>
                <p className="text-sm text-gray-700 w-[80%] mt-1">
                  {q.details}
                </p>
                <div className="text-xs font-semibold text-[#8D8D8D] mt-2">
                  Replies • 10 reply
                  <span className="float-right text-xs text-heading  font-semibold cursor-pointer">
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
                    <MoreVertical className="w-4 h-4 text-black" />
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
                <div className="flex gap-6 mt-4 text-sm ml-28 text-[#8D8D8D]">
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
          {}
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              className="text-black font-extrabold flex items-center gap-2 text-sm"
            >
              Load More
              <MdKeyboardDoubleArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      {}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex justify-center items-center p-4">
          <div className="bg-white w-full max-w-xl p-6 rounded-lg relative shadow-xl overflow-hidden">
            {}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl font-light"
              aria-label="Close"
            >
              &times;
            </button>
            {}
            <h3 className="text-xl font-medium text-gray-800 mb-6">
              Ask Question
            </h3>
            {}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <img
                  src={priyasingh}
                  alt="User Avatar"
                  className="w-14  rounded-full mr-3 border border-gray-200"
                />
                <div className=" gap-1.5 flex flex-col">
                  {" "}
                  <p className=" text-heading font-semibold">Priya singh</p>
                  <div className="relative inline-block text-left">
                    <select className="appearance-none  border border-gray-100 rounded-md py-1 pl-3 pr-10 text-xs text-black leading-tight focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600 cursor-pointer">
                      <option>Public</option>
                      <option>Private</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg
                        className="fill-current h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className=""></div>
              <button className="bg-heading text-xs hover:bg-green-800 text-white font-medium py-3 px-10 rounded-md transition duration-200">
                Ask
              </button>
            </div>
            {}
            <div className="mb-6 relative">
              <label className="absolute top-0 left-3 -translate-y-1/2 bg-white px-1 text-xs font-medium text-gray-700 z-10">
                Add Question <span className="text-red-500">*</span>
              </label>
              <div className="relative mt-2">
                <input
                  id="question"
                  className="w-full border border-gray-300 p-3 pr-20 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600 placeholder-gray-400"
                  placeholder="Ask your question here"
                  maxLength={50}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                  .max 50 words
                </span>
              </div>
            </div>
            {}
            <div className="mb-6 relative">
              <label className="absolute top-0 left-3 -translate-y-1/2 bg-white px-1 text-xs font-medium text-gray-700 z-10">
                Add Description
              </label>
              <div className="relative mt-2">
                <textarea
                  id="description"
                  className="w-full border border-gray-300 p-3 pr-20 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600 placeholder-gray-400 resize-y"
                  placeholder="Add your description here"
                  rows={4}
                  maxLength={70}
                ></textarea>
                <span className="absolute right-3 bottom-3 text-xs text-gray-500">
                  .max 70 words
                </span>
              </div>
            </div>
            {}
            <div className="relative mb-6">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-gray-700">
                Attachments
              </label>
              <div className="flex justify-between items-center border border-gray-300 rounded-md p-3 text-sm text-gray-500 mt-2">
                <span className="italic">Add attachments</span>
                <div className="flex items-center gap-3">
                  <GoDeviceCameraVideo
                    color="#3A643B"
                    size={20}
                    className=" cursor-pointer"
                  />
                  <HiOutlinePhoto
                    color="#3A643B"
                    size={20}
                    className=" cursor-pointer"
                  />
                  <IoDocumentTextOutline
                    color="#3A643B"
                    size={20}
                    className=" cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {}
    </>
  );
};
export default ForumComponent;
