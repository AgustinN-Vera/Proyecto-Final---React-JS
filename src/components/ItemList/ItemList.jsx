import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
import "./ItemList.css";

export const ItemList = ({ products }) => {
  if (!products.length) {
    return <p className="status-message">No hay productos para mostrar</p>;
  }

  return (
    <div className="container">
      {products.map((product) => (
        <Link
          key={product.id}
          to={`/product/${product.id}`}
          className="item-link"
        >
          <Item {...product} />
        </Link>
      ))}
    </div>
  );
};
