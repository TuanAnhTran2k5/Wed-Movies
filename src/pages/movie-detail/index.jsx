import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import VideoCard from "../../components/video-card";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import Tag from "../../components/tag";
import CastCard from "../../components/cast-card";
import "./index.scss"

function MovieDetail() {
  // xac dinh id la gi
  const { movieId } = useParams();
  console.log(movieId);
  const [movieDetail, setMovieDetail] = useState({});
  // useState dung de luu bien
  const [credits, setCredits] = useState({});
  const [videos, setVideos] = useState({});

  // vua vao trang thi goi useEffect truoc
  useEffect(() => {
    fetchMovieDetail();
    fetchCredits();
    fetchVideos();
  }, []);

  const fetchMovieDetail = async () => {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=a10ee5569194b352bcca20840b7f8a32`
    );
    console.log(response.data);
    setMovieDetail(response.data);
  };

  const fetchCredits = async () => {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=a10ee5569194b352bcca20840b7f8a32`
    );
    console.log(response.data);
    setCredits(response.data);
  };
  const fetchVideos = async () => {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=a10ee5569194b352bcca20840b7f8a32`
    );
    console.log(response.data);
    setVideos(response.data);
  };

  return (
    <div className="movie-detail">
      <div className="banner">
        <img
          className="big-img"
          src={` https://image.tmdb.org/t/p/original${movieDetail?.backdrop_path} `}
          alt=""
        />

        <div className="content">
          <div className="left">
            <img
              className="big-img"
              src={` https://image.tmdb.org/t/p/original${movieDetail?.poster_path} `}
              alt=""
            />
          </div>

          <div className="right">
            <h1>{movieDetail?.title}</h1>
            <p className="tagline">{movieDetail?.tagline}</p>
            {movieDetail.genres?.map((genre) => (
              <Tag>{genre.name}</Tag>
            ))}
            {/* đây là kĩ thuật MAP, để lấy cái mình cần từ một mảng */}

            <div className="circleRating">
              <CircularProgressbar
                value={movieDetail.vote_average}
                maxValue={10}
                text={movieDetail.vote_average?.toFixed(1)}
                styles={buildStyles({
                  pathColor:
                    movieDetail.vote_average < 5
                      ? "red"
                      : movieDetail.vote_average < 7
                      ? "orange"
                      : "green",
                })}
              />
            </div>

            <h3>Overview</h3>
            <p>{movieDetail.overview}</p>

            <div className="box"><div className="info">
                <span className="label">Status:</span>
                <span className="value">{movieDetail.status}</span>
              </div>

              <div className="info">
                <span className="label">Release Date:</span>
                <span className="value">{movieDetail.release_date}</span>
              </div>

              <div className="info">
                <span className="label">Runtime:</span>
                <span className="value">{movieDetail.runtime}</span>
              </div>
            </div>

            <div className="box">
              <div className="info">
                <span className="label">Director:</span>
                <span className="value">
                  {
                    credits.crew?.filter((item) => item.job === "Director")[0]
                      .name
                  }
                </span>
              </div>
            </div>

            <div className="box">
              <div className="info">
                <span className="label">Writer:</span>
                <span className="value">
                  {
                    credits.crew?.filter((item) => item.job === "Writer")[0]
                      .name
                  }
                </span>
              </div>
            </div>
          </div>

          {/* hieu ung SKELETON */}
        </div>

        <div className="overlay"></div>
      </div>
      <div className="top-cast-section">
        <h2 className="top-cast-section__title">Top Cast</h2>
        <div className="top-cast-section__list">
          {credits.cast?.slice(0, 6).map((cast) => (
            <CastCard
              img={`https://image.tmdb.org/t/p/original/${cast.profile_path}`}
              name={cast.name}
              character={cast.character}
            />
          ))}
        </div>
      </div>

      <div className="video-section">
        <h2 className="video-section__title">Official Video</h2>
        <div className="video-section__list">
          {videos.results?.slice(0, 4).map((video) => (
            <VideoCard
              img={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
              name={video.name}
            url={`https://www.youtube.com/watch?v=${video.key} `}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;

// - home -> movie-detail
// - movie-detail -> lấy ra movieId
// - lấy data => API -> response (thông tin chi tiết: id, name...)
// - lưu vào state là movieDetail</div>