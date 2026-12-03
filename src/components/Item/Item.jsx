import "./Item.css";

export const Item = ({ name, price, description, image, children }) => {
  return (
    <article className="item">
      <div className="item-media">
        <img src={image} alt={name} className="item-image" />
      </div>
      <div className="item-body">
        <h2 className="item-title">{name}</h2>
        <p className="item-description">{description}</p>
        <p className="item-price">${price}</p>
        {children && <div className="item-actions">{children}</div>}
      </div>
    </article>
  );
};
