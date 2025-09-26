import logo from "../../assets/img/logo.png";
import "./Header.css";
function Header() {
  return (
    <div className="container">
      <header>
        <div className="sticky_menu">
          <div className="left_menu">
            <div className="logo">
              <img src={logo} alt="Logo" />
            </div>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Movies</a></li>
              <li><a href="#">Series</a></li>
              <li><a href="#">Collection</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          <div className="right_menu">
            <i className="fa-solid fa-magnifying-glass"></i>
            <i className="fa-solid fa-bell"></i>
            <i className="fa-solid fa-user"></i>
            <i className="fa-regular fa-sun"></i>
          </div>
        </div>
      </header>
    </div>
  );
}
export default Header;