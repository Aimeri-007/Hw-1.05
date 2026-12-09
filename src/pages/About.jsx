export default function About() {
  return (
    <section className="page-box">
      <h1>О нас</h1>
      <p>
        Это учебный мини-проект «Каталог товаров». Он сделан на React и
        React Router, а товары загружаются с сайта{" "}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
          dummyjson.com
        </a>
        .
      </p>
      <h3>Что умеет сайт:</h3>
      <ul>
        <li>Многостраничная навигация (NavLink)</li>
        <li>Поиск товаров через параметр ?q=</li>
        <li>Фильтр по категориям через параметр ?category=</li>
        <li>Страница товара с кнопкой «Назад»</li>
        <li>Страница ошибки и страница 404</li>
      </ul>
    </section>
  );
}
