import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productsService";
import "./ItemDetailContainer.css";

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [itemDetail, setItemDetail] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setItemDetail(null);
    setLoading(true);
    setError(null);

    getProductById(id)
      .then((data) => setItemDetail(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="status-message">Cargando...</p>;
  if (error) return <p className="error status-message">{error}</p>;
  if (!itemDetail) return <p className="status-message">Producto no encontrado</p>;

  return (
    <section className="detail-section">
      <h1 className="page-title">Detalles del producto</h1>
      <ItemDetail item={itemDetail} />
    </section>
  );
};
