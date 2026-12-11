import { WiHumidity, WiStrongWind, WiSunrise, WiSunset } from "react-icons/wi";
import { FaMapMarkerAlt, FaTemperatureHigh } from "react-icons/fa";

function CurrentWeather({ weather, units = "metric" }) {
  const tempUnit = units === "metric" ? "°C" : "°F";
  const speedUnit = units === "metric" ? "m/s" : "mph";
  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  return <section className="current-weather" aria-label="Current weather">
    <div className="weather-top"><div><h2><FaMapMarkerAlt className="icon" /> {weather.name}, {weather.sys.country}</h2><p>{weather.weather[0].description}</p></div>
      <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} alt={weather.weather[0].description} className="weather-icon" /></div>
    <div className="temperature"><strong>{Math.round(weather.main.temp)}{tempUnit}</strong><span>Feels like {Math.round(weather.main.feels_like)}{tempUnit}</span></div>
    <div className="weather-details">
      <div className="detail-card"><FaTemperatureHigh className="detail-icon" /><div><h4>Feels like</h4><p>{Math.round(weather.main.feels_like)}{tempUnit}</p></div></div>
      <div className="detail-card"><WiStrongWind className="detail-icon" /><div><h4>Wind speed</h4><p>{weather.wind.speed} {speedUnit}</p></div></div>
      <div className="detail-card"><WiHumidity className="detail-icon" /><div><h4>Humidity</h4><p>{weather.main.humidity}%</p></div></div>
      <div className="detail-card"><WiSunrise className="detail-icon" /><div><h4>Sunrise</h4><p>{sunrise}</p></div></div>
      <div className="detail-card"><WiSunset className="detail-icon" /><div><h4>Sunset</h4><p>{sunset}</p></div></div>
    </div>
  </section>;
}
export default CurrentWeather;