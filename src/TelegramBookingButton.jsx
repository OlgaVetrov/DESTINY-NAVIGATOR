import { useState } from "react";

function TelegramBookingButton({ service }) {
  const [loading, setLoading] = useState(false);

  const openTelegram = (link) => {
    window.open(link, "_blank");
  };

  const handleBooking = () => {
    const telegram = "IngaNW";
    const link = `https://t.me/${telegram}?text=Здравствуйте!%0AХочу записаться на услугу: ${service}`;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      openTelegram(link);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      openTelegram(link);
      setLoading(false);
    }, 2000);
  };

  return (
    <>
      {loading && (
        <div className="booking-loader">
          <div className="loader-circle"></div>

          <h2>✨Вы на пути к своему Светлому Будущему✨</h2>
        </div>
      )}

      <button onClick={handleBooking}>Записаться</button>
    </>
  );
}

export default TelegramBookingButton;
