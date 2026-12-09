import { Link } from "react-router-dom";

// Карточка одного товара в каталоге
export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="card">
      <div className="card-img">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="card-body">
        <span className="badge">{product.category}</span>
        <h3 className="card-title">{product.title}</h3>
        <div className="card-bottom">
          <span className="price">${product.price}</span>
          <span className="rating">⭐ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}
