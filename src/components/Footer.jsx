import React from 'react'
import { FOOTER_CONTACT_INFO } from '../data/pages'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo" aria-label="Информация о салоне">
      <div className="container footer-inner">
        <div className="col">
          <strong style={{ fontSize: '1.1rem' }}>Delote Beauty</strong>
          <p>Профессиональный салон красоты, где забота о вас — в каждой процедуре.</p>
        </div>

        <div className="col">
          <h4>Контакты</h4>
          <address style={{ fontStyle: 'normal' }}>
            <a href={`tel:${FOOTER_CONTACT_INFO.phone}`}>{FOOTER_CONTACT_INFO.phone}</a><br />
            <a href={`mailto:${FOOTER_CONTACT_INFO.email}`}>{FOOTER_CONTACT_INFO.email}</a>
          </address>
        </div>

        <div className="col">
          <h4>Адрес</h4>
          <p>{FOOTER_CONTACT_INFO.address}</p>
        </div>

        <div className="col">
          <h4>Режим работы</h4>
          {Object.entries(FOOTER_CONTACT_INFO.hours).map(([day, time]) => (
            <div key={day} style={{ marginBottom: '4px' }}>
              <strong>{day}:</strong> {time}
            </div>
          ))}
          <p style={{ fontSize: '0.85rem', margin: '8px 0 0 0' }}>{FOOTER_CONTACT_INFO.timezone}</p>
        </div>
      </div>
      <div className="copyright">
        © {CURRENT_YEAR} Delote Beauty — Все права защищены | Создано <a href="https://taplink.cc/solijon_solayev" target="_blank" rel="noopener noreferrer">Solijon Solayev</a>
      </div>
    </footer>
  )
}

