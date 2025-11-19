import Hero from '../components/Hero';
import { REVIEWS_DATA } from '../data/pages';

const renderStars = (rating) => '★'.repeat(rating);

export default function ReviewsPage() {
  return (
    <main className="main">
      <Hero 
        title="Отзывы клиентов"
        subtitle="Мнения наших постоянных клиентов"
      />
      
      <section className="reviews-section" aria-label="Отзывы клиентов">
        <div className="container">
          <h1 className="section-title">Что говорят о нас</h1>
          
          <div className="reviews-grid-new" role="list">
            {REVIEWS_DATA.map(review => (
              <div key={review.id} className="review-card-new" role="listitem">
                <div className="review-stars">
                  {renderStars(review.rating)}
                </div>
                <h3 className="review-author-new">{review.author}</h3>
                <p className="review-service-new">{review.service}</p>
                <p className="review-text-new">"{review.text}"</p>
                <p className="review-date-new">{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
