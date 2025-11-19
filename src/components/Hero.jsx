import React from 'react'

const HERO_BG_IMAGE = 'https://cdn.prod.website-files.com/63d06fa3150c60feef4b9cb8/63e494fed57494525d553b11_image-asset-33.jpg'
const HERO_THUMB_IMAGE = 'https://media.deloitte.com/is/image/deloitte/sustainability-social-impact-banner:Mobile?$Responsive$&fmt=webp&fit=stretch,1&dpr=on,2.625'

export default function Hero({ title, subtitle, ctaLink = '/contact', ctaText = 'Записаться' }) {
  const isHomePage = !title;
  
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-media" aria-hidden="true">
          <img src={HERO_BG_IMAGE} alt="Salon interior" />
        </div>

        <div className="overlay">
          <div className="hero-text">
            {isHomePage ? (
              <>
                <h1>
                  Салон красоты «Delote‑Beauty»
                  <br />на Крестовском
                </h1>
                <p>
                  Профессиональные услуги по уходу за лицом и телом — 
                  эстетика и забота в каждой процедуре.
                </p>
                <div className="hero-cta">
                  <a className="btn primary" href="/products" aria-label="Записаться на услуги">Записаться</a>
                  <a className="btn" href="/about" aria-label="Узнать подробнее о салоне">Подробнее</a>
                </div>
              </>
            ) : (
              <>
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
                <div className="hero-cta">
                  <a className="btn primary" href={ctaLink} aria-label={ctaText}>{ctaText}</a>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="circle-thumb" aria-hidden="true">
          <img src={HERO_THUMB_IMAGE} alt="Beauty service" />
        </div>
      </div>
    </section>
  )
}

