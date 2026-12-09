import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import ErrorPage from "./pages/ErrorPage";
import { productLoader } from "./api";

// (общая шапка с меню).
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
     
      { path: "products", element: <Catalog /> },
      {
        path: "products/:id",
        element: <Product />,
        // loader кидает ошибку, если товара нет -> сработает errorElement
        loader: productLoader,
        errorElement: <ErrorPage />,
      },
      { path: "about", element: <About /> },
    
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
