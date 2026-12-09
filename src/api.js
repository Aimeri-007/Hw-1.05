// Все запросы к https://dummyjson.com есть в одном месте.
const BASE_URL = "https://dummyjson.com";

// Список для фильтра
export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error("Не удалось загрузить категории");
  return res.json(); 
}

// Список товаров. Учитываем поиск и категорию
export async function getProducts({ q = "", category = "" } = {}) {
  let url;

  if (category) {
    // Фильтр по категории: /products/category/{name}
    url = `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=30`;
  } else if (q) {
    // Поиск: /products/search?q=...
    url = `${BASE_URL}/products/search?q=${encodeURIComponent(q)}&limit=30`;
  } else {
    url = `${BASE_URL}/products?limit=30`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Не удалось загрузить товары");
  const data = await res.json();
  let products = data.products;

  // текст ищем сами среди товаров категории.
  if (category && q) {
    const text = q.toLowerCase();
    products = products.filter((p) => p.title.toLowerCase().includes(text));
  }

  return products;
}

// loader для страницы товара
export async function productLoader({ params }) {
  const res = await fetch(`${BASE_URL}/products/${params.id}`);

  if (res.status === 404) {
    // Бросаем Response — react-router покажет errorElement
    throw new Response("Товар не найден", { status: 404 });
  }
  if (!res.ok) {
    throw new Response("Ошибка сервера", { status: res.status });
  }
  return res.json();
}
