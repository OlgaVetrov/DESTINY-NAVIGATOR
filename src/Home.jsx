import "./App.css";
import { services } from "./services";
import TelegramBookingButton from "./TelegramBookingButton";

function Home() {
  const filteredServices = services.filter((service) => service.price >= 100);

  return (
    <div className="cont">
      <h1>Услуги</h1>

      <div className="services">
        {filteredServices.map((service) => (
          <div className="service-card" key={service.id}>
            <p className="title">{service.title}</p>

            <p>{service.description}</p>

            <p className="price">
              {service.priceDescription}: {service.price} €
            </p>

            <TelegramBookingButton service={service.title} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
