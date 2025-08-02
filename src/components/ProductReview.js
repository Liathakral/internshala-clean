import React from 'react';

const reviews = [
  {
    name: "Sabarinathi",
    date: "20 January 2023",
    rating: 5,
    comment:
      "Might be bit early to confirm but yes I can see noticeable difference in my hairfall. will, write again after using it for longer periods",
  },
  {
    name: "Sabarinathi",
    date: "20 January 2023",
    rating: 5,
    comment:
      "Might be bit early to confirm but yes I can see noticeable difference in my hairfall. will, write again after using it for longer periods",
  },
];

export default function ProductReviews() {
  return (
    <section className="bg-background font-nunito py-10 px-4 md:px-16">
      <h2 className="text-center text-xl md:text-2xl font-semibold font-poppins text-gray-800 mb-6">
        Reviews and Ratings
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
        <div className="bg-[#FDEAD2] gap-3 rounded-xl px-6 py-7 text-center md:text-left w-full md:max-w-xs flex items-center">
          <p className="text-3xl font-bold text-gray-900">5.0</p>
        <div>  <p className="text-[#f59e0b] text-lg">★★★★★</p>
          <p className="text-xs text-heading">Based on 20 reviews</p></div>
        </div>

        <div className="flex gap-4">
          <button className=" px-4 shadow-gray-950 py-3 rounded-md  shadow-sm hover:bg-gray-100 text-xs text-heading">
            See More Reviews
          </button>
          <button className=" px-4 py-3  shadow-gray-950  rounded-md  shadow-sm hover:bg-gray-100 text-xs text-heading">
            Write a review
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review, index) => (
          <div key={index} className="bg-[#FDEAD2] rounded-lg px-4 py-3 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="bg-white w-7 h-7 rounded-full flex items-center justify-center text-gray-600 font-bold">
                “
              </div>
              <p className="text-sm text-gray-700">{review.comment}</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 px-9">
              <span>{review.name}</span>
              <span>
                {review.date} ·{" "}
                <span className="text-[#f59e0b]">{"★".repeat(review.rating)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
