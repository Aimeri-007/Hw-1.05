import { useLoaderData, useNavigate } from "react-router-dom";

export default function Product() {
  // данные уже загружены loader'ом (см. router.jsx и api.js)
  const product = useLoaderData();
  const navigate = useNavigate();

  return (
    <section>
      {/* navigate(-1) — вернуться на предыдущую страницу в истории */}
      <button className="btn btn-outline" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="product">
        <div className="product-img">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="product-info">
          <span className="badge">{product.category}</span>
          <h1>{product.title}</h1>
          {product.brand && <p className="muted">Бренд: {product.brand}</p>}
          <p>{product.description}</p>

          <div className="product-meta">
            <span className="price big">${product.price}</span>
            <span className="rating">⭐ {product.rating}</span>
            <span className="muted">В наличии: {product.stock} шт.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
