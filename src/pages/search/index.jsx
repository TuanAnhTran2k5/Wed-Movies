import React, { useEffect, useState } from "react";
import "./index.scss";
import Container from "../../components/container";
import { useParams } from "react-router-dom";
import axios from "axios";
import MovieCard from "../../components/movie-card";
function SearchPage() {
  // B1: lay keyWord
  const { keyWord } = useParams();

  const [movies, setMovies] = useState([]);

  const fetchSearchMovies = async () => {
    const reponse = await axios.get(
      `https://api.themoviedb.org/3/search/multi?query=${keyWord}&page=1&api_key=a10ee5569194b352bcca20840b7f8a32`
    );
    console.log(reponse.data);
    setMovies(reponse.data.results)
  };

  useEffect(() => {
    fetchSearchMovies();
  }, []);

  return (
    <Container>
      <div className="search-page">
        <div>
          <h2>Search results of '{keyWord}'</h2>

        <div className="movieList">
                {movies.map( movie =>  <MovieCard  
            id={movie.id}
            name={movie.title ? movie.title : movie.name }
            description={movie.release_date ? movie.release_date : movie.first_air_date}
            img={movie.poster_path}
            
            />)}
        </div>

        </div>
      </div>
    </Container>
  );
}

export default SearchPage;
