import React, { useState } from 'react'
import { FAQ_ITEMS, FOOTER_CONTACT_INFO } from '../data/pages'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email) {
      alert('Пожалуйста, заполните имя и email')
      return
    }
    alert(`Спасибо, ${form.name}! Ваше сообщение получено. Мы свяжемся с вами в ближайшее время.`)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <h1>Свяжитесь с нами</h1>
          <p className="lead">Мы всегда рады помочь. Оставьте сообщение, и мы ответим в течение 24 часов.</p>
        </div>
      </section>

      <section className="container contact-content">
        <div className="contact-main">
          <div className="contact-info">
            <div className="info-block">
              <h3>Контактная информация</h3>
              <p className="description">Свяжитесь с нами по телефону, визиту или электронной почте</p>
              
              <div className="info-item">
                <span className="label">Телефон</span>
                <p><a href={`tel:${FOOTER_CONTACT_INFO.phone}`}>{FOOTER_CONTACT_INFO.phone}</a></p>
              </div>

              <div className="info-item">
                <span className="label">Email</span>
                <p><a href={`mailto:${FOOTER_CONTACT_INFO.email}`}>{FOOTER_CONTACT_INFO.email}</a></p>
              </div>

              <div className="info-item">
                <span className="label">Адрес</span>
                <p>{FOOTER_CONTACT_INFO.address}</p>
              </div>
            </div>

            <div className="info-block">
              <h3>Режим работы</h3>
              <p style={{ fontSize: '0.9rem', color: '#a8a8a8', marginBottom: '12px' }}>{FOOTER_CONTACT_INFO.timezone}</p>
              <div className="hours">
                {Object.entries(FOOTER_CONTACT_INFO.hours).map(([day, time]) => (
                  <div key={day} className="hour-item">
                    <span className="day">{day}</span>
                    <span className="time">{time}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.85rem', color: '#a8a8a8', marginTop: '12px' }}>💬 Доступны онлайн консультации по записи</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form" aria-label="Форма обратной связи">
            <h3>Отправить сообщение</h3>
            
            <div className="form-group">
              <label htmlFor="name">Имя *</label>
              <input type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Ваше имя" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Телефон</label>
              <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+7 (___) ___-__-__" />
            </div>

            <div className="form-group">
              <label htmlFor="message">Сообщение</label>
              <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Ваше сообщение..."></textarea>
            </div>

            <button type="submit" className="btn primary">Отправить</button>
          </form>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <h2>Часто задаваемые вопросы</h2>
          <div className="faq-grid">
            {FAQ_ITEMS.map((item, index) => (
              <div key={index} className="faq-item">
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="map-section" aria-label="Наше местоположение на карте">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1996.7558996166422!2d30.262874600000004!3d59.9693725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469636b73a4ea6f3%3A0xfc42b5461c61d6fc!2sKrestovskiy%20Prospekt%2C%2013%2C%202%204%2C%20Sankt-Peterburg%2C%20Russia%2C%20197110!5e0!3m2!1sen!2s!4v1763500009944!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: 'var(--radius)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Расположение салона Delote Beauty на карте Санкт-Петербурга"
          ></iframe>
        </div>
      </section>
    </>
  )
}
