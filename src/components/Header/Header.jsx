import { Link } from "react-router-dom";
import logo from "../../assets/leaf.svg";
import { Nav } from "../Nav/Nav";
import "./Header.css";

export const Header = () => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <img src={logo} alt="Logo de Brote" className="logo-img" />
            <span className="logo-text">Brote</span>
          </Link>
        </div>
        <Nav />
      </div>
    </header>
  );
};
