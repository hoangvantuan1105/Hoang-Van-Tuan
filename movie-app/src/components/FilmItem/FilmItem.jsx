import { useState } from "react";
import "./FilmItem.css";
function FilmItem({ poster, trailer, title, genre }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="film_item"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={poster} alt={title} className="poster" />

      {isHovered && (
        <div className="film_popup">
          <video src={trailer} autoPlay muted loop />
          <div className="film_info_hover">
            <h3>{title}</h3>
            <p>{genre}</p>
            <button className="watch_now" onClick={window.location.href='#'}>▶ Xem Ngay</button>
          </div>
        </div>
      )}
    </div>
  );
}
export default FilmItem;