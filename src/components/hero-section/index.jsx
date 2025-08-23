import React, { useState } from "react";
import "./index.scss";
import { useNavigate } from "react-router-dom";
function HeroSection() {
  // b1: lay keyWork n dung nhap
  const [keyWord, setKeyWord] = useState("");

  const navigate = useNavigate();
  // b2: actinon => chuyen qua page seach (kem theo KeyWord)
  const handleSearch = () => {
      navigate(`/search/${keyWord}`)
  }

  return (
    <div className="hero-section">
      <div className="hero-section__content">
        <h1>Welcome</h1>
        <p>Millions of movies, TV shows and people to discover. Explore now.</p>
        <div className="search">
          <input
            value={keyWord}
            onChange={(event) => setKeyWord(event.target.value)}
            type="text"
            placeholder="Search for the movie or TV show..."
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>
      <div className="overlay"></div>
    </div>
  );
}

export default HeroSection;
