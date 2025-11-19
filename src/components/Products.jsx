import React from "react";
import { SERVICES } from "../data/products";

export default function Products() {
  return (
    <section id="products" className="services container" aria-label="Наши услуги и специальности">
      <h2 style={{ textAlign: "center", marginBottom: 18 }}>Услуги</h2>

      <div className="grid" role="list">
        {SERVICES.map((service) => (
          <article key={service.id} className="service-card" role="listitem" aria-label={service.title}>
            <img src={service.img} alt={`${service.title} в салоне Delote Beauty`} loading="lazy" />
            <div className="meta">
              <h4>{service.title}</h4>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
