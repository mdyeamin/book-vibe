import { use, useContext, useState } from "react";
import { useParams } from "react-router";
import { BookContext } from "../../context/BookProvider";
const booksPromise = fetch("/booksData.json").then((res) => res.json());
const Details = () => {
  const books = use(booksPromise);
  const { id } = useParams();

  const expectedBook = books.find((book) => book.bookId == id);
  const {
    bookId,
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = expectedBook;

const {handleMakeAsRead,handleWishlist} = useContext(BookContext)

  return (
    <div className="container mx-auto px-4 py-12 lg:py-20">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Side: Book Image Container */}
        <div className="w-full lg:w-5/12 bg-[#1313130d] rounded-3xl p-12 lg:p-24 flex justify-center items-center">
          <img
            src={image}
            alt="Book Cover"
            className="w-full h-auto drop-shadow-2xl object-contain max-w-[350px]"
          />
        </div>

        {/* Right Side: Book Information */}
        <div className="w-full lg:w-7/12 space-y-6">
          {/* Title and Author */}
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold font-serif text-[#131313]">
              {bookName}
            </h1>
            <p className="text-xl font-medium text-[#131313CC]">
              By : {author}
            </p>
          </div>

          <div className="border-t border-b border-gray-200 py-4">
            <p className="text-xl font-medium text-[#131313CC]">{category}</p>
          </div>

          {/* Review Section */}
          <p className="text-[#131313B3] leading-relaxed">
            <span className="font-bold text-[#131313]">Review : </span>
            {review}
          </p>

          {/* Tags */}
          <div className="flex items-center gap-4">
            <span className="font-bold text-[#131313]">Tag</span>
            <div className="flex gap-3">
                {tags.map((tag,i)=>

              <span key={i} className="text-[#23BE0A] bg-[#23BE0A0D] px-4 py-1 rounded-full font-medium">
                #{tag}
              </span>
                )}
              
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6"></div>

          {/* Technical Details Table */}
          <div className="space-y-3">
            <div className="flex items-center">
              <p className="w-40 text-[#131313B3]">Number of Pages:</p>
              <p className="font-bold text-[#131313]">{totalPages}</p>
            </div>
            <div className="flex items-center">
              <p className="w-40 text-[#131313B3]">Publisher:</p>
              <p className="font-bold text-[#131313]">{publisher}</p>
            </div>
            <div className="flex items-center">
              <p className="w-40 text-[#131313B3]">Year of Publishing:</p>
              <p className="font-bold text-[#131313]">{yearOfPublishing}</p>
            </div>
            <div className="flex items-center">
              <p className="w-40 text-[#131313B3]">Rating:</p>
              <p className="font-bold text-[#131313]">{rating}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            <button onClick={()=>handleMakeAsRead(expectedBook)} className="btn btn-outline border-gray-300 hover:bg-[#23BE0A] hover:border-[#23BE0A] px-8 text-lg rounded-xl transition-all duration-300">
              Read
            </button>
            <button onClick={()=>handleWishlist(expectedBook)} className="btn bg-[#50B1C9] hover:bg-[#3f98ae] text-white border-none px-8 text-lg rounded-xl">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
