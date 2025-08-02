import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import expert from '../assets/expert.png';
const experts = [
  {
    name: 'Dr. Vaishali Sharma',
    title: 'Ayurveda Practitioner (BAMS, MD)',
    experience: '25 years of experience',
    specialization: 'Skin Specialist',
    rating: 4.5,
    image: expert,
  },
  {
    name: 'Dr. Amit Gupta',
    title: 'Ayurveda Consultant (BAMS)',
    experience: '18 years of experience',
    specialization: 'Hair Specialist',
    rating: 4.7,
    image: expert,
  },
  {
    name: 'Dr. Neha Verma',
    title: 'Ayurveda Expert (BAMS, MD)',
    experience: '22 years of experience',
    specialization: 'Gut Health',
    rating: 4.6,
    image: expert,
  },
  {
    name: 'Dr. Rajesh Mehta',
    title: 'Ayurveda Healer (BAMS)',
    experience: '15 years of experience',
    specialization: 'Men’s Health',
    rating: 4.3,
    image: expert,
  },
];
const MeetExperts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) setItemsPerPage(1);
      else if (window.innerWidth < 1024) setItemsPerPage(2);
      else setItemsPerPage(3);
    };
    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);
  const visibleExperts = experts.slice(currentIndex, currentIndex + itemsPerPage);
  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };
  const handleNext = () => {
    if (currentIndex + itemsPerPage < experts.length) {
      setCurrentIndex((prev) => prev + itemsPerPage);
    }
  };
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-16 bg-white text-center">
      <h2 className="text-xl sm:text-2xl font-semibold mb-8">Meet our Experts</h2>
      <div className="relative">
        {}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 bg-white border rounded-full p-2 shadow-md z-10 disabled:opacity-30"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex + itemsPerPage >= experts.length}
          className=" flex absolute right-0 top-1/2 -translate-y-1/2 bg-white border rounded-full p-2 shadow-md z-10 disabled:opacity-30"
        >
          <ChevronRight />
        </button>
        {}
        <div className={`grid gap-4 sm:gap-6 justify-center lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 overflow-x-auto`}>
          {visibleExperts.map((expert, idx) => (
            <div
              key={idx}
              className="bg-[#fef6e8] w-full flex-shrink-0 rounded-b-[53px] h-[390px] rounded-t-3xl shadow-md text-center"
            >
              <div className="relative">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 mt-10 mx-auto rounded-full object-cover"
                />
                <div className="absolute bg-customdarkoverlay px-3 py-0.5 flex rounded-xl bg-opacity-[70%] top-24 left-1/2 transform -translate-x-1/2">
                  <span className="text-xs font-bold text-white">{expert.rating}</span>
                  <span className="text-xs text-yellow-500 ml-1">★</span>
                </div>
              </div>
              <h3 className="pt-5 font-extrabold text-sm sm:text-md">{expert.name}</h3>
              <p className="text-xs text-nowrap text-[#838383]">{expert.title}</p>
              <p className="flex justify-center items-center gap-2 text-xs pb-3 text-black">
                <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10m-9 4h6m-7 4h8" />
                </svg>
                {expert.experience}
              </p>
              <div className="text-xs bg-amrutamgreen-12 border px-3 py-1 inline-block rounded-full text-heading font-medium">
                {expert.specialization}
              </div>
              <div className="pt-20">
                <button className="bg-heading text-white w-full rounded-b-full py-4 text-sm hover:bg-green-800 transition">
                  Book a session
                </button>
              </div>
            </div>
          ))}
        </div>
        {}
        <div className="flex justify-center gap-2 mt-3">
          {Array.from({ length: Math.ceil(experts.length / itemsPerPage) }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i === Math.floor(currentIndex / itemsPerPage) ? 'bg-green-700' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
      {}
      <button className="mt-8 bg-[#DBE3DC] border border-heading text-heading text-sm px-5 py-2 rounded-md hover:bg-gray-100 transition">
        Find more experts →
      </button>
    </div>
  );
};
export default MeetExperts;
