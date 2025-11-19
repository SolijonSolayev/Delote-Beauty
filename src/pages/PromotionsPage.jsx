import Hero from '../components/Hero';
import { PROMOTIONS_DATA } from '../data/pages';

export default function PromotionsPage() {
  return (
    <main className="main">
      <Hero 
        title="Акции и предложения"
        subtitle="Выгодные предложения специально для вас"
      />
      
      <section className="promotions-section" aria-label="Текущие акции">
        <div className="container">
          <h1 className="section-title">Спешите, акции ограничены</h1>
          
          <div className="promotions-grid-new" role="list">
            {PROMOTIONS_DATA.map(promo => (
              <div key={promo.id} className="promo-card-new" role="listitem">
                <div className="promo-image-wrapper">
                  <img 
                    src={promo.image} 
                    alt={promo.title}
                    loading="lazy"
                    className="promo-image"
                  />
                </div>
                <div className="promo-content-new">
                  <h3 className="promo-title-new">{promo.title}</h3>
                  <p className="promo-description-new">{promo.description}</p>
                  <p className="promo-validity-new">До: {promo.validUntil}</p>
                  <button className="promo-btn-new">Подробнее</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
