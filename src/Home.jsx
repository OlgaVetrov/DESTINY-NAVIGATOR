import { useState } from "react";
import "./App.css";

function Home() {
  const [loading, setLoading] = useState(false);

  const services = [
    {
      id: 1,
      title: "Энергетические чистки и исцеление",
      description:
        "Освобождение от негативных влияний, магических воздействий, энергетических блоков, чужих «подключений».  Исцеление родовых сценариев, кармических программ, уходящих корнями в прошлые воплощения.",
      price: 200,
      priceDescription: "Энергетичсекая работа (сеанс)",
    },

    {
      id: 2,
      title: "«Матрица Судьбы» — анализ и ответы на вопросы",
      description:
        "Я помогаю увидеть структуру вашей жизни: деньги, отношения, здоровье, реализацию. Это не гадание — это карта вашей души, которая показывает ваш истинный путь и даёт ответы на многие интересующие вас вопросы.",
      price: 100,
      priceDescription: 'Расчёт "Матрицы Судьбы" и рекомендации',
    },
  ];

  const filteredServices = services.filter((service) => service.price >= 100);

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

          <h2>✨Вы на пути к своему Светлому Будущему✨</h2>
        </div>
      )}

      <h1>Услуги</h1>

      <div className="services">
        {filteredServices.map((service) => (
          <div className="service-card" key={service.id}>
            <p className="title">{service.title}</p>

            <p>{service.description}</p>

            <p className="price">
              {service.priceDescription}: {service.price} €
            </p>

            <button onClick={() => handleBooking(service.title)}>
              Записаться
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
