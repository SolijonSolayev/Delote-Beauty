import React from 'react'
import Products from '../components/Products'

const CTA_TEXT = 'Выберите подходящую услугу'
const CTA_DESCRIPTION = 'Каждая процедура выполняется опытными мастерами с использованием современного оборудования'
const CTA_LINK = '/contact'
const CTA_BUTTON_TEXT = 'Записаться на консультацию'

export default function ProductsPage() {
  return (
    <>
      <section className="products-hero">
        <div className="container">
          <h1>Наши услуги</h1>
          <p className="lead">Полный спектр профессиональных услуг для вашей красоты и здоровья</p>
        </div>
      </section>

      <section className="container products-content">
        <Products />
      </section>

      <section className="services-cta">
        <div className="container">
          <h2>{CTA_TEXT}</h2>
          <p>{CTA_DESCRIPTION}</p>
          <a href={CTA_LINK} className="btn primary" aria-label="Перейти в форму записи на консультацию">{CTA_BUTTON_TEXT}</a>
        </div>
      </section>
    </>
  )
}
