import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import Home from "../pages/home/Home";
import Books from "../pages/books/Books";
import ErrorPage from "../pages/error/Error";
import Details from "../pages/details/Details";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true,
        Component: Home 
      },
      {
        path: "books",
        Component: Books,
      },
      {
        path: "details/:id",
        Component: Details  ,
        // loader : ()=>fetch("booksData.json")
      }
    ],
    // errorElement: <ErrorPage/>
  },
]);
