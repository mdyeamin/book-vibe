import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvider';
import BookCard from '../ui/BookCard';

const ReadList = () => {
    const { makeAsRead} = useContext(BookContext);
    return (
        <div>
            {makeAsRead.map(book=>  <BookCard key={book.bookId} book={book}/>)}
        </div>
    );
};

export default ReadList;