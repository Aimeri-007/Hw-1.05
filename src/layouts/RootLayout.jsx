import { NavLink, Outlet } from "react-router-dom";

// каркас
export default function RootLayout() {
  
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <div className="layout">
      <header className="header">
        <div className="container header-inner">
          <NavLink to="/" className="logo">
            🛍️ Каталог
          </NavLink>

          <nav className="nav">
            {/* end — чтобы Главная не была активной везде */}
            <NavLink to="/" end className={linkClass}>
              Главная
            </NavLink>
            <NavLink to="/products" className={linkClass}>
              Каталог
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              О нас
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">Мини-проект «Каталог товаров» · данные с dummyjson.com</div>
      </footer>
    </div>
  );
}
