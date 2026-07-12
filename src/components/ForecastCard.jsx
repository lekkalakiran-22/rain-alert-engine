import {
  WiHumidity
} from "react-icons/wi";
import {FaTemperatureHigh } from "react-icons/fa";
function ForecastCard({ item, index }) {
  const colors = [
     "#5dea20",
    "#e06f12",
    "#e911c8",
    "#851ff1",
  ];

  const date = new Date(item.dt * 1000);

  return (
   <div
  className="forecast-card"
>
      <div
        className="card-header"
        style={{
          background: colors[index % colors.length],
        }}
      >
        {date.toLocaleDateString("en-US", {
          weekday: "short",
          day: "numeric",
          month: "short",
        })}
        <br />

        {date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>

      <div className="card-body">
      <img
          src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
          alt={item.weather[0].description}
          className="forecast-icon"
        />
        <p className="chance">
          💧 {Math.round(item.pop * 100)}% Chance
        </p>

        <p className="temp">
          🌡 {Math.round(item.main.temp)}°C
        </p>

        <p className="desc">
          {item.weather[0].description}
        </p>
      </div>
    </div>
  );
}

export default ForecastCard;