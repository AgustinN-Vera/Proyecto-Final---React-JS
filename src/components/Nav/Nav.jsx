import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Nav.css";

export const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav aria-label="Navegación principal">
      <ul className="navlist">
        <li>
          <Link to="/" className="nav-link">
            Home
          </Link>
        </li>
        <li>
          <Link to="/category/interior" className="nav-link">
            Interior
          </Link>
        </li>
        <li>
          <Link to="/category/exterior" className="nav-link">
            Exterior
          </Link>
        </li>
        <li>
          <Link to="/category/macetas" className="nav-link">
            Macetas
          </Link>
        </li>
        <li>
          <Link to="/cart" className="nav-link">
            Carrito
            {totalItems > 0 && <span className="incart">{totalItems}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
};
