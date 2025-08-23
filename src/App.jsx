import React from "react";
import Home from "./pages/home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MovieDetail from "./pages/movie-detail";
import 'react-circular-progressbar/dist/styles.css';
import Demo from "./pages/demo-responsive";
import SearchPage from "./pages/search";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },  {
      path: "/movie/:movieId", //slug
      element: <MovieDetail/>,
    },
    {
      path: "/search/:keyWord", //slug
      element: <SearchPage/>,
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;
