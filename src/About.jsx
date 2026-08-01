import { useState, useEffect } from "react";
import Inga from "./assets/Inga.png";
import "./App.css";

function About() {
  const [slide, setSlide] = useState(1);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, [slide]);

  const changeSlide = (number) => {
    setVisible(false);

    setTimeout(() => {
      setSlide(number);
    }, 300);
  };

  const handleBooking = (service) => {
    const telegram = "IngaNW";

    window.open(
      `https://t.me/${telegram}?text=Здравствуйте!%0AХочу записаться на услугу: ${service}`,
      "_blank",
    );
  };

  return (
    <div className={visible ? "cont about-page show" : "cont about-page"}>
      {slide === 1 && (
        <>
          <h1>Обо мне</h1>

          <div className="services">
            <div className="service-card">
              <p>
                Меня зовут Инга. Я — потомственный целитель с 35-летним стажем
                практической работы.
              </p>

              <p>
                Мой путь — не теория. Это тысячи часов работы с людьми, с их
                болью, кармой, судьбами.
              </p>

              <p>
                Я прошла через собственные трансформации, чтобы сегодня быть
                проводником для других, который не просто «знает», а
                действительно может помочь.
              </p>

              <p>
                Я работаю на стыке энергетики и глубинной психологии, объединяя
                древние методы и современное понимание человека как системы —
                Тела, Души, Духа и Рода.
              </p>

              <img
                src={Inga}
                className="base"
                width="300"
                height="300"
                alt="photo of Inga"
              />

              <button className="more-button" onClick={() => changeSlide(2)}>
                Узнать больше о моём даре
              </button>
            </div>
          </div>
        </>
      )}

      {slide === 2 && (
        <>
          <h2>✨Мой дар✨</h2>

          <div className="services">
            <div className="service-card">
              <p>Я вижу первопричину.</p>

              <p>
                Мне не нужны долгие расспросы — я считываю то, что лежит глубже
                симптомов. Где блок, откуда идёт боль, какой родовой узел
                тянется из прошлого, какое влияние пришло извне.
              </p>

              <p>
                Я не просто убираю последствия — я нахожу корень, и исцеляю его.
              </p>

              <p>
                Это мой природный дар, переданный по роду и усиленный
                десятилетиями практики.
              </p>

              <button onClick={() => handleBooking("Косультация с Ингой")}>
                Написать мне в Telegram
              </button>

              <button className="more-button" onClick={() => changeSlide(1)}>
                Вернуться назад
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default About;
