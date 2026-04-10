import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvider';
import BookCard from '../ui/BookCard';

const WishList = () => {
    const { makeWishlist} = useContext(BookContext);
    return (
        <div>
            {makeWishlist.map(book=>  <BookCard key={book.bookId} book={book}/>)}
        </div>
    
    );
};

export default WishList;