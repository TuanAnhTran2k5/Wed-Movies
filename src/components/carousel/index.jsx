import React, { useEffect, useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import "./index.scss";

// import required modules
import { Navigation } from "swiper/modules";
import MovieCard from "../movie-card";
import axios from "axios";

export default function Carousel({ heading , url}) {
  // danh sach phim => data type => array => []
  const [movies, setMovies] = useState([]);

  const fetchMovie = async () => {
    // hanh dong: Lay DS movies Len

    const response = await axios.get(url);

    // console.log(response.data.results);
    setMovies(response.data.results);
  };

  // chay function khi load trang len
  useEffect(() => {
    fetchMovie();
  }, []);

  return (
    <div className="carrousel">
      <h2>{heading}</h2>
      <Swiper
        navigation={true}
        modules={[Navigation]}
        slidesPerView={5}
        spaceBetween={10}
      >
        {/* map  */}
        {movies.map((movie) => (
          <SwiperSlide>
            <MovieCard  
            id={movie.id}
            name={movie.title ? movie.title : movie.name }
            description={movie.release_date ? movie.release_date : movie.first_air_date}
            img={movie.poster_path}
            
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
