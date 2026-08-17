"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

export function FashionProject() {
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const autoOpened = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (!autoOpened.current && available > 0 && window.scrollY / available > 0.72) {
        autoOpened.current = true;
        setFormOpen(true);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFormOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const openForm = () => {
    autoOpened.current = true;
    setFormOpen(true);
  };

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NŌRRA — на главную">Nōrra.</a>
        <nav aria-label="Основная навигация">
          <a href="#story">ИСТОРИЯ</a>
          <a href="#collection">КОЛЛЕКЦИЯ</a>
          <a href="#about">О БРЕНДЕ</a>
          <button type="button" onClick={openForm}>КОНТАКТ</button>
        </nav>
        <button className="menu-button" type="button" aria-label="Открыть форму" onClick={openForm}>
          <span />
          <span />
        </button>
        <button className="season-button" type="button" onClick={openForm}>COLLECTION 26</button>
      </header>

      <section className="hero" id="top">
        <h1>
          <span>NŌRRA</span>
          <span>RED STUDY</span>
        </h1>
        <div className="hero-foot">
          <a href="#story">СКРОЛЛ — СМОТРЕТЬ ИСТОРИЮ</a>
          <button type="button" onClick={openForm}>ОТКРЫТЬ КОЛЛЕКЦИЮ ↗</button>
        </div>
      </section>

      <section className="campaign-image" id="story" aria-label="Кампания Red Study">
        <img src="/media/red-closeup.jpg" alt="Редакционный портрет новой коллекции NŌRRA" />
        <span className="image-index">NŌRRA / 01</span>
      </section>

      <section className="manifesto" id="collection">
        <div className="ghost-word" aria-hidden="true">Daring</div>
        <div className="manifesto-grid">
          <p className="eyebrow">Новая глава</p>
          <div className="perspective-copy">
            <p>
              Красный — это не цвет сезона. Это состояние, которое не просит
              разрешения. Red Study исследует силу формы через свет, движение
              и точную, почти архитектурную посадку.
            </p>
            <div className="manifesto-meta">
              <span>ART DIRECTION / NŌRRA STUDIO</span>
              <span>MOSCOW — 2026</span>
            </div>
          </div>
        </div>
        <div className="manifesto-bottom" id="about">
          <span>СОЗДАНО ДЛЯ ДВИЖЕНИЯ</span>
          <button type="button" onClick={openForm}>ПОЛУЧИТЬ ПОЛНУЮ ПОДБОРКУ ↗</button>
        </div>
      </section>

      {formOpen && (
        <div className="form-overlay" role="dialog" aria-modal="true" aria-labelledby="form-title" onMouseDown={(e) => {
          if (e.currentTarget === e.target) setFormOpen(false);
        }}>
          <div className="form-card">
            <div className="form-visual" aria-hidden="true">
              <img src="/media/red-fullbody.jpg" alt="" />
              <span>NŌRRA / PRIVATE VIEW</span>
            </div>
            <div className="form-content">
              <button className="form-close" type="button" onClick={() => setFormOpen(false)} aria-label="Закрыть форму">×</button>
              {sent ? (
                <div className="form-success">
                  <span>ЗАЯВКА ПРИНЯТА / 01</span>
                  <h2>Скоро пришлём<br />подборку.</h2>
                  <p>Свяжемся с вами и покажем полную версию проекта и доступные направления.</p>
                  <button type="button" onClick={() => setFormOpen(false)}>ВЕРНУТЬСЯ К ПРОЕКТУ</button>
                </div>
              ) : (
                <>
                  <span className="form-kicker">PRIVATE VIEW / COLLECTION 26</span>
                  <h2 id="form-title">Посмотреть<br />всю историю?</h2>
                  <p className="form-lead">Оставьте контакты — пришлём полную подборку проектов и предложим подходящие варианты.</p>
                  <form onSubmit={submitForm}>
                    <label>
                      <span>КАК ВАС ЗОВУТ</span>
                      <input name="name" type="text" autoComplete="name" placeholder="Имя" required />
                    </label>
                    <label>
                      <span>КУДА НАПИСАТЬ</span>
                      <input name="contact" type="text" autoComplete="tel" placeholder="Телефон или Telegram" required />
                    </label>
                    <button className="submit-button" type="submit">ПОЛУЧИТЬ ПОДБОРКУ <b>↗</b></button>
                    <small>Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.</small>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
