import Hero from '../components/Hero';
import { COSMETICS_PRICES, COSMETICS_IMAGES } from '../data/pages';

export default function CosmeticsPage() {
  return (
    <main className="main">
      <Hero 
        title="Цены на услуги"
        subtitle="Прозрачные цены на все услуги"
      />
      
      <section className="prices-section" aria-label="Прайс-лист услуг">
        <div className="container">
          <div className="prices-layout">
            <div className="prices-images">
              {COSMETICS_IMAGES.map((img, idx) => (
                <img 
                  key={idx}
                  src={img} 
                  alt={`Услуга красоты ${idx + 1}`}
                  loading="lazy"
                  className="prices-image"
                />
              ))}
            </div>
            
            <div className="prices-list">
              <div className="price-items">
                {COSMETICS_PRICES.map(item => (
                  <div key={item.id} className="price-item">
                    <div className="price-info">
                      <h3 className="price-name">{item.name}</h3>
                      <p className="price-description">{item.description}</p>
                    </div>
                    <span className="price-amount">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-label="Заказать услугу">
        <div className="container">
          <h2>Закажите услугу прямо сейчас</h2>
          <button className="cta-button" aria-label="Перейти к заказу">Записаться</button>
        </div>
      </section>
    </main>
  );
}
