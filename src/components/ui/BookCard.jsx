import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const BookCard = ({book}) => {
    const {bookId,bookName,author,image,rating,category,tags} = book
    return (
        <Link to={`details/${bookId}`} className="card bg-white border border-gray-200 rounded-3xl p-6 transition-all hover:shadow-lg cursor-pointer">
        {/* Image Container with light gray background */}
        <figure className="bg-[#F3F3F3] rounded-2xl py-8 mb-6 h-[230px] flex items-center justify-center">
          <img
            src={image}
            alt="Book Cover"
            className="h-full object-contain drop-shadow-xl"
          />
        </figure>

        {/* Tags Section */}
        <div className="flex gap-3 mb-4">
            {tags.map((tag,i)=>

                <span key={i} className="bg-[#23BE0A0D] text-[#23BE0A] px-4 py-1 rounded-full text-sm font-medium">
           {tag}
          </span>
            )}
          
         
        </div>

        {/* Book Info Section */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-[#131313] font-serif leading-tight">
            {bookName}
          </h2>
          <p className="text-[#131313CC] font-medium text-base">
            By : {author}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-300 my-5"></div>

        {/* Footer Section */}
        <div className="flex justify-between items-center text-[#131313CC] font-medium">
          <span>{category}</span>
          <div className="flex items-center gap-2">
            <span>{rating}</span>
            <Star size={20} className="text-gray-600" />
          </div>
        </div>
      </Link>
    );
};

export default BookCard;
