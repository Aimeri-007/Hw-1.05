import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getCategories, getProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function Catalog() {
 
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // поле поиска хранит текст, пока пользователь печатает
  const [text, setText] = useState(q);

  // если адрес изменился, то обновим поле
  useEffect(() => {
    setText(q);
  }, [q]);

  // категории грузим один раз
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // товары грузим каждый раз, когда меняется q или category
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    getProducts({ q, category })
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // защита от гонки запросов
    return () => {
      cancelled = true;
    };
  }, [q, category]);

  // собираем новые параметры, пустые не добавляем
  function updateParams(newQ, newCategory) {
    const params = {};
    if (newQ) params.q = newQ;
    if (newCategory) params.category = newCategory;
    setSearchParams(params);
  }

  function handleSearch(e) {
    e.preventDefault();
    updateParams(text.trim(), category);
  }

  function handleCategory(e) {
    updateParams(q, e.target.value);
  }

  function handleReset() {
    setSearchParams({});
  }

  return (
    <section>
      <h1>Каталог товаров</h1>

      <div className="toolbar">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="search"
            placeholder="Поиск товара..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="btn">
            Найти
          </button>
        </form>

        <select value={category} onChange={handleCategory} className="select">
          <option value="">Все категории</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        {(q || category) && (
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Сбросить
          </button>
        )}
      </div>

      {loading && <p className="status">Загрузка...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="status">Ничего не найдено 😕</p>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <p className="muted count">Найдено товаров: {products.length}</p>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
