import { Link } from "react-router-dom";

// Страница 404 — для несуществующих адресов
export default function NotFound() {
  return (
    <section className="page-box center">
      <div className="big-code">404</div>
      <h1>Страница не найдена</h1>
      <p>Такого адреса на нашем сайте нет.</p>
      <Link to="/" className="btn">
        На главную
      </Link>
    </section>
  );
}
