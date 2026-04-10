import React from "react";
import heroImg from '../../assets/hero.png'
const Banner = () => {
  return (
    <div className="hero bg-[#1313130d] min-h-96 rounded-3xl overflow-hidden mt-8 px-8 lg:px-24">
      <div className="hero-content flex-col lg:flex-row-reverse gap-10 lg:gap-24">
        {/* Book Image Section */}
        <div className="flex-1 flex justify-center">
          <img
            src={heroImg}
            className="max-w-xs md:max-w-sm drop-shadow-2xl"
            alt="Book Cover"
          />
        </div>

        {/* Content Section */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-[#131313] font-serif">
            Books to freshen up <br className="hidden lg:block" /> your
            bookshelf
          </h1>
          <div className="mt-8 lg:mt-12">
            <button className="btn bg-[#23BE0A] hover:bg-[#1e9d08] border-none text-white px-7 py-4 h-auto text-xl font-bold">
              View The List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
