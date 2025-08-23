import React, { useEffect, useState } from "react";
import Header from "../../components/header";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./index.scss";
import Tag from "../../components/tag";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";

function MovieDetail() {
  // Xat dinh id la gi?

  const { movieId } = useParams();
  console.log(movieId);

  const [movieDatail, setmovieDatail] = useState({});
  const [credits, setcredits] = useState({});

  // https://api.themoviedb.org/3/movie/1087192?api_key=a10ee5569194b352bcca20840b7f8a32
  // chay vo day trc
  useEffect(() => {
    fectchMovieDetail();
    fetchCredits();
  }, []);

  const fectchMovieDetail = async () => {
    const repsponse = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=a10ee5569194b352bcca20840b7f8a32`
    );
    console.log(repsponse.data);
    setmovieDatail(repsponse.data);
  };

  const fetchCredits = async () => {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=a10ee5569194b352bcca20840b7f8a32`
    );
    setcredits(response.data);
  };

  return (
    <div className="movie-detail">
      <Header />

      <div className="banner">
        <img
          className="big-img"
          src={` https://image.tmdb.org/t/p/original${movieDatail?.backdrop_path} `}
          alt=""
        />

        <div className="content">
          <div className="left">
            <img
              src={` https://image.tmdb.org/t/p/original${movieDatail?.poster_path} `}
              alt=""
            />
          </div>
          <div className="rigth">
            <h1>{movieDatail.title}</h1>
            <p className="tagLine">{movieDatail.tagline}</p>
            {movieDatail.genres?.map((genre) => (
              <Tag>{genre.name}</Tag>
            ))}

            <div className="circleRating">
              <CircularProgressbar
                value={movieDatail.vote_average}
                maxValue={10}
                text={movieDatail.vote_average?.toFixed(1)}
                styles={buildStyles({
                  pathColor:
                    movieDatail.vote_average < 5
                      ? "red"
                      : movieDatail.vote_average < 7
                      ? "orange"
                      : "green",
                })}
              />
            </div>

            <h3>Overview</h3>
            <p>{movieDatail.overview}</p>
            <div className="box">
              <div className="infor">
                <span className="lable">Status:</span>
                <span className="valua">{movieDatail.status}</span>
              </div>

              <div className="infor">
                <span className="lable">Release Date:</span>
                <span className="valua">{movieDatail.release_date}</span>
              </div>

              <div className="infor">
                <span className="lable">RunTime:</span>
                <span className="valua">{movieDatail.runtime}</span>
              </div>
            </div>

            <div className="box">
              <div className="infor">
                <span className="lable">Director:</span>
                <span className="valua">
                  {credits.crew?.filter((item) => item.job === "Director")[0] &&
                    credits.crew?.filter((item) => item.job === "Director")[0]
                      .name}
                </span>
              </div>
            </div>

            <div className="box">
              <div className="infor">
                <span className="lable">Writer:</span>
                <span className="valua">
                  {credits.crew?.filter((item) => item.job === "Writer")[0] &&
                    credits.crew?.filter((item) => item.job === "Writer")[0]
                      .name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;

// - home =>  movie-Detail
// - movie-Detail => lay id
// - lay data tu API
// - luu vao stay
