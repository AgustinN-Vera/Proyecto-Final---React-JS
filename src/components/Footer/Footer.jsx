import "./Footer.css";

// Direcciones de ejemplo: A reemplazar en un futuro por las reales
const WHATSAPP_URL = "https://wa.me/5491100000000";
const INSTAGRAM_URL = "https://www.instagram.com/brote_tienda";

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-brand">Brote — Plantas que le dan vida a tu casa</span>
        <ul className="footer-list">
          <li>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};
