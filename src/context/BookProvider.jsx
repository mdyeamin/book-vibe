import React, { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [makeAsRead, setMakeAsRead] = useState([]);
  const [makeWishlist, setMakeWishlist] = useState([]);

  const handleMakeAsRead = (currentBook) => {
    console.log(currentBook);

    // const ExpectedMakeAsRead = books.find(book=>book.bookId == bookId)

    if (makeAsRead.find((book) => book.bookId == currentBook.bookId)) {
      toast.warning("sorry, you can't added again");
    } else {
      setMakeAsRead([...makeAsRead, currentBook]);
      toast.success("added make as read successfully");
    }
  };
  const handleWishlist = (currentBook) => {
    if (makeAsRead.find((book) => book.bookId === currentBook.bookId)) {
      return toast.error("This item is already in read list");
    }

    // const ExpectedMakeAsRead = books.find(book=>book.bookId == bookId)

    if (makeWishlist.find((book) => book.bookId == currentBook.bookId)) {
      toast.warning("sorry, you can't added again");
    } else {
      setMakeWishlist([...makeWishlist, currentBook]);
      toast.success("added wishlist successfully");
    }
  };

  const data = {
    handleMakeAsRead,
    makeAsRead,
    setMakeAsRead,
    handleWishlist,
    makeWishlist,
    setMakeWishlist,
  };

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
