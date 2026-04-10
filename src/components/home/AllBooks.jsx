import { use } from "react";
import BookCard from "../ui/BookCard";

const booksPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(booksPromise);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 container mx-auto">
      {books.map(book=> <BookCard key={book.bookId} book={book}/>)
      }
    </div>
  );
};

export default AllBooks;
