import React from "react";
import Hero from "../components/Hero";
import Products from "../components/Products";
import Gallery from "../components/Gallery";
import {
  QUOTE_TEXT,
  QUOTE_SUBTITLE,
  LOGO_PLACEHOLDERS,
} from "../data/products";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="quote-section" aria-label="О нашей философии красоты">
        <div className="container">
          <blockquote cite="#about">{QUOTE_TEXT}</blockquote>
          <p className="muted">{QUOTE_SUBTITLE}</p>
        </div>
      </section>

      <section aria-label="Наши услуги">
        <Products />
      </section>

      <section className="container" aria-label="Партнёры и бренды">
        <div className="logos">
          {LOGO_PLACEHOLDERS.map((logo, index) => (
            <img key={index} src={logo.src} alt={logo.alt} />
          ))}
        </div>
      </section>

      <section aria-label="Галерея наших работ">
        <Gallery />
      </section>
    </>
  );
}
