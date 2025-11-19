import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header
      className="site-header"
      role="banner"
      aria-label="Основное меню навигации"
    >
      <div className="header-inner">
        <div className="brand">
          <Link to="/" aria-label="Delote Beauty — главная страница">
            Delote Beauty
          </Link>
        </div>
        <nav className="nav" role="navigation" aria-label="Основная навигация">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label="Главная страница"
          >
            Главная
          </NavLink>
          <NavLink
            to="/masters"
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label="Наши мастера"
          >
            Мастера
          </NavLink>
          <NavLink
            to="/cosmetics"
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label="Косметика и продукты"
          >
            Косметика
          </NavLink>
          <NavLink
            to="/promotions"
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label="Акции и скидки"
          >
            Акции
          </NavLink>
          <NavLink
            to="/reviews"
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label="Отзывы клиентов"
          >
            Отзывы
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label="Контактная информация"
          >
            Контакты
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
