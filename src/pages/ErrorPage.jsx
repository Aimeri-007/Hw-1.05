import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  let title = "Что-то пошло не так";
  let text = "Произошла непредвиденная ошибка.";

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = "Товар не найден";
      text = "Товара с таким номером не существует.";
    } else {
      text = `Ошибка ${error.status}: ${error.statusText || error.data}`;
    }
  } else if (error instanceof Error) {
    text = error.message;
  }

  return (
    <section className="page-box center">
      <div className="big-code">😕</div>
      <h1>{title}</h1>
      <p>{text}</p>
      <Link to="/products" className="btn">
        Вернуться в каталог
      </Link>
    </section>
  );
}
