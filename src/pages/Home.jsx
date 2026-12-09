import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <h1>Добро пожаловать в наш каталог 👋</h1>
      <p>
        Здесь можно посмотреть товары, найти нужный через поиск и отфильтровать
        по категории. Данные приходят из открытого API dummyjson.com.
      </p>
      <Link to="/products" className="btn">
        Перейти в каталог →
      </Link>
    </section>
  );
}
