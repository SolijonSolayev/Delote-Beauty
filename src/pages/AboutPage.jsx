import React from 'react'
import { VALUES, TEAM_MEMBERS } from '../data/about'

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h1>О салоне Delote Beauty</h1>
          <p className="lead">Мы создаём пространство, где красота встречается с заботой, а профессионализм — с личным вниманием к каждому клиенту.</p>
        </div>
      </section>

      <section className="container about-content">
        <div className="content-block">
          <h2>Наша история</h2>
          <p>Delote Beauty создана с убеждением, что качественный уход за собой — это не роскошь, а необходимость. На протяжении нескольких лет мы совершенствуем свои навыки, используя только проверенные методики и лучшие материалы.</p>
          <p>Каждый мастер нашей команды прошёл специальное обучение, чтобы предоставить вам безопасное, эффективное и приятное обслуживание.</p>
        </div>

        <div className="values-grid">
          {VALUES.map((value, index) => (
            <div key={index} className="value-card">
              <div className="icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>

        <div className="team-section">
          <h2>Наша команда</h2>
          <p className="section-desc">Опытные мастера, преданные искусству и мастерству</p>
          <div className="team-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <div key={index} className="team-card">
                <div className="card-img" style={{ background: member.gradient }}></div>
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p>{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Готовы к преобразованию?</h2>
          <p>Запишитесь на первую консультацию и откройте для себя разницу профессионального ухода</p>
          <a href="/contact" className="btn primary" aria-label="Записаться на консультацию">Записаться сейчас</a>
        </div>
      </section>
    </>
  )
}
