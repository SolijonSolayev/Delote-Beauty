import Hero from '../components/Hero';
import { MASTERS_DATA, FOOTER_CONTACT_INFO } from '../data/pages';

export default function MastersPage() {
  return (
    <main className="main">
      <Hero 
        title="Наши мастера"
        subtitle="Квалифицированная команда профессионалов"
      />
      
      <section className="masters-section" aria-label="Команда мастеров">
        <div className="container">
          <h1 className="section-title">Наша команда</h1>
          <p className="section-subtitle">
            Каждый мастер — специалист высокого уровня с авторским подходом
          </p>
          
          <div className="masters-grid-2x3" role="list">
            {MASTERS_DATA.map(master => (
              <div key={master.id} className="master-card-new" role="listitem">
                <a href={master.instagram} className="master-link" aria-label="Instagram profile">
                  <div className="master-image-wrapper">
                    <img 
                      src={master.image} 
                      alt={master.name}
                      loading="lazy"
                      className="master-image"
                    />
                  </div>
                </a>
                <div className="master-info-new">
                  <h3 className="master-name-new">{master.name}</h3>
                  <p className="master-specialty-new">{master.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="footer-section" aria-label="Kontaktlar">
        <div className="container footer-grid">
          <div className="footer-col">
            <h4>Контакты</h4>
            <p><a href={`tel:${FOOTER_CONTACT_INFO.phone}`}>{FOOTER_CONTACT_INFO.phone}</a></p>
            <p><a href={`mailto:${FOOTER_CONTACT_INFO.email}`}>{FOOTER_CONTACT_INFO.email}</a></p>
          </div>
          <div className="footer-col">
            <h4>Режим работы</h4>
            {Object.entries(FOOTER_CONTACT_INFO.hours).map(([day, time]) => (
              <p key={day}>{day}: {time}</p>
            ))}
          </div>
          <div className="footer-col">
            <h4>Адрес</h4>
            <p>{FOOTER_CONTACT_INFO.address}</p>
          </div>
          <div className="footer-col">
            <h4>Часовой пояс</h4>
            <p>{FOOTER_CONTACT_INFO.timezone}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
