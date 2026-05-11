"use client";

import { useState } from "react";
import { ArrowLeft, Menu, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

const products = [
  { name: "Overshirt Cloud", price: 89990, category: "Abrigos", color: "Arena" },
  { name: "Pantalon Studio", price: 74990, category: "Bottoms", color: "Grafito" },
  { name: "Bolso Compact", price: 49990, category: "Accesorios", color: "Oliva" },
  { name: "Knit Essential", price: 64990, category: "Tejidos", color: "Marfil" },
];

const categories = ["Todo", "Abrigos", "Bottoms", "Accesorios", "Tejidos"];

function formatPrice(value: number) {
  return new Intl.NumberFormat("es-CL", {
    currency: "CLP",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}

export default function EcommerceDemo() {
  const [category, setCategory] = useState("Todo");
  const [cart, setCart] = useState(2);
  const [query, setQuery] = useState("");

  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === "Todo" || product.category === category;
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="demo-page shop-demo">
      <Link href="/" className="demo-back shop-back">
        <ArrowLeft size={16} /> Aura Web
      </Link>

      <nav className="shop-nav">
        <div>
          <Menu size={23} />
          <Search size={23} />
        </div>
        <strong>STUDIO</strong>
        <div>
          <span>Login</span>
          <span className="shop-bag">
            <ShoppingBag size={23} />
            <small>{cart}</small>
          </span>
        </div>
      </nav>

      <section className="shop-hero shop-hero-rich">
        <div>
          <span>Nueva coleccion</span>
          <h1>Essentials para todos los dias.</h1>
          <a href="#productos" className="demo-button demo-button-light">
            Comprar ahora
          </a>
        </div>
        <aside className="shop-drop">
          <span className="demo-kicker">Drop activo</span>
          <strong>12 prendas</strong>
          <p>Looks editados para oficina, viaje y fin de semana.</p>
        </aside>
      </section>

      <section className="shop-toolbar" aria-label="Filtros de tienda">
        <div className="shop-search">
          <Search size={18} />
          <input
            aria-label="Buscar productos"
            placeholder="Buscar producto"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="shop-filter-pills">
          <SlidersHorizontal size={18} />
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "is-active" : ""}
              type="button"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section id="productos" className="shop-products" aria-label="Productos destacados">
        {visibleProducts.map((product) => {
          const index = products.findIndex((item) => item.name === product.name);
          return (
            <article key={product.name}>
              <button
                className={`product-photo product-photo-${index + 1}`}
                type="button"
                onClick={() => setCart((value) => value + 1)}
                aria-label={`Agregar ${product.name} al carrito`}
              >
                <span>Agregar</span>
              </button>
              <div className="product-row">
                <div>
                  <h2>{product.name}</h2>
                  <p>{product.color}</p>
                </div>
                <strong>{formatPrice(product.price)}</strong>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
