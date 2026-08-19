import "./App.css";
import { useState } from "react";

function School() {
  const [loading, setLoading] = useState(false);

  const handleBooking = (service) => {
    const telegram = "IngaNW";
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      window.open(
        `https://t.me/${telegram}?text=Здравствуйте!%0AХочу записаться на услугу: ${service}`,
        "_blank",
      );
      return;
    }

    setLoading(true);

    setTimeout(() => {
      window.open(
        `https://t.me/${telegram}?text=Здравствуйте!%0AХочу записаться на услугу: ${service}`,
        "_blank",
      );

      setLoading(false);
    }, 2000);
  };

  return (
    <div className="cont">
      {loading && (
        <div className="booking-loader">
          <div className="loader-circle"></div>
          <h2>✨Вы на пути к своему Посвящению✨ </h2>
        </div>
      )}

      <h1>Обучение работе со Стихиями</h1>

      <div className="services">
        <div className="service-card">
          <h3>Курс «Методы очищения 4 Стихиями» + посвящение в Кругу Стихий</h3>

          <p>
            Я передаю знания о правильном взаимодействии с Воздухом, Огнём,
            Водой и Землёй.
          </p>

          <p>
            Вы научитесь очищать себя, близких и своё пространство — без
            сторонней помощи.
          </p>

          <h3 className="course-price">
            <span>Стоимость: (5 недель)</span>
            <span>400 €</span>
          </h3>

          <button onClick={() => handleBooking("Обучение работе со Стихиями")}>
            Записаться
          </button>
        </div>
      </div>
    </div>
  );
}

export default School;
