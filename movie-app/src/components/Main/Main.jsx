import { useState } from "react";
import FilmItem from "../FilmItem/FilmItem";
import "./Main.css";
function Main() {
  const movies = [
    {
      id: 1,
      img: "src/assets/img/home_bn1.png",
      title: "The Dark Knight",
      description:
        "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham",
    },
    {
      id: 2,
      img: "src/assets/img/home_bn2.png",
      title: "John Wick ",
      description:
        "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom..",
    },
    {
      id: 3,
      img: "src/assets/img/home_bn3.png",
      title: "Spider-man",
      description:
        "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong...",
    },
  ];

  const [selectedMovie, setSelectedMovie] = useState(movies[0]);

  return (
    <div className="container">
      <section>
        <div
          className="background_banner"
          style={{ backgroundImage: `url(${selectedMovie.img})` }}
        >
          <div className="content_bn">
            <div className="main_content">
              <h1>{selectedMovie.title}</h1>
              <p>{selectedMovie.description}</p>
            </div>
            <div className="btn_hero_bn">
              <a href="#" className="watch_movie_btn">
                <i className="fa-solid fa-play"></i>
                <span>Watch Movie</span>
              </a>
              <a href="#" className="more_info">
                <span>More Info</span>
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="movie_gallery">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="movie_item"
              onClick={() => setSelectedMovie(movie)} 
            >
              <img src={movie.img} alt={movie.title} />
            </div>
          ))}
        </div>
      </section>

       <section>
        <div className="box_film_trend">
          <div className="title_home">
            <h2>Trends</h2>
            <a href="#">See More →</a>
          </div>

          <div className="box_film">
            <FilmItem
              poster="src/assets/img/pham_nhan_tu_tien.png"
              trailer="src/assets/video/pham.mp4"
              title="The Flash"
              genre="Action • Sci-Fi"
            />

            <FilmItem
              poster="src/assets/img/pham_nhan_tu_tien.png"
              trailer="src/assets/video/pham.mp4"
              title="Avengers"
              genre="Action • Fantasy"
            />
              <FilmItem
              poster="src/assets/img/pham_nhan_tu_tien.png"
              trailer="src/assets/video/pham.mp4"
              title="Avengers"
              genre="Action • Fantasy"
            />
              <FilmItem
              poster="src/assets/img/pham_nhan_tu_tien.png"
              trailer="src/assets/video/pham.mp4"
              title="Avengers"
              genre="Action • Fantasy"
            />
              <FilmItem
              poster="src/assets/img/pham_nhan_tu_tien.png"
              trailer="src/assets/video/pham.mp4"
              title="Avengers" 
              genre="Action • Fantasy"
            />
              <FilmItem
              poster="src/assets/img/pham_nhan_tu_tien.png"
              trailer="src/assets/video/pham.mp4"
              title="Avengers"
              genre="Action • Fantasy"
            />
          </div>
        </div>
      </section>
      <section>
          <div className="box_movies">
            <div className="title_home">
            <h2>Movies</h2>
            <a href="#">See More →</a>
          </div>
            <div class="box_slide_genre">
          <i class="fa-solid fa-chevron-left" id="prev"></i>

          <div class="genres-wrapper">
            <div class="genres" id="genres">
              <a href="#" class="active">Drama</a>
              <a href="#">Action</a>
              <a href="#">Adventure</a>
              <a href="#">Romance</a>
              <a href="#">Fantasy</a>
              <a href="#">Comedy</a>
              <a href="#">Animation</a>
              <a href="#">Thriller</a>
              <a href="#">Horror</a>
              <a href="#">Sci-Fi</a>
              <a href="#">Documentary</a>
              <a href="#">Musical</a>
              <a href="#">Mystery</a>
            </div>
          </div>

          <i class="fa-solid fa-chevron-right" id="next"></i>
        </div>

          </div>
      </section>
    </div>
  );
}

export default Main;