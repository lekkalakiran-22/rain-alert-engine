import { motion } from "framer-motion";
import {
  WiHumidity,
  WiStrongWind,
  WiSunrise,
  WiSunset
} from "react-icons/wi";

import { FaMapMarkerAlt,FaTemperatureHigh } from "react-icons/fa";
function CurrentWeather({ weather }) {
  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  return (
    <div className="current-weather">
      <div className="weather-top">
        <div>
         <h2>
  <FaMapMarkerAlt className="icon" />
  {" "}
  {weather.name}
</h2>
          <p>{weather.weather[0].main}</p>
        </div>

        <img
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
  alt={weather.weather[0].description}
  className="weather-icon"
/>
      </div>

      <motion.h1
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{
    type: "spring",
    stiffness: 120
  }}
>
  {Math.round(weather.main.temp)}°C
</motion.h1>

      <div className="weather-details">

        <div className="detail-card">
         <FaTemperatureHigh className="detail-icon" />
          <div>
            <h4>Feels Like</h4>
            <p>{Math.round(weather.main.feels_like)}°C</p>
          </div>
        </div>

        <div className="detail-card">
         <WiStrongWind className="detail-icon" />
          <div>
            <h4>Wind</h4>
            <p>{weather.wind.speed} m/s</p>
          </div>
        </div>

        <div className="detail-card">
          <WiHumidity className="detail-icon" />
          <div>
            <h4>Humidity</h4>
            <p>{weather.main.humidity}%</p>
          </div>
        </div>

        <div className="detail-card">
          <WiSunrise className="detail-icon" />
          <div>
            <h4>Sunrise</h4>
            <p>{sunrise}</p>
          </div>
        </div>

        <div className="detail-card">
          <span>🌇</span>
          <div>
            <h4>Sunset</h4>
            <p>{sunset}</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CurrentWeather;