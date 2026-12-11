import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import "./App.css";
import Footer from "./footer";
import { motion } from "framer-motion";

const getWeatherErrorMessage = (status) => {
  if (status === 401) {
    return "Invalid or missing OpenWeather API key. Please check your configuration.";
  }
  if (status === 404) {
    return "City not found. Please check the city name and try again.";
  }
  if (status === 429) {
    return "API rate limit exceeded. Please wait a moment and try again.";
  }
  if (status >= 500) {
    return `Weather service error (${status}). Please try again later.`;
  }
  return `Unable to fetch weather data (error ${status}). Please try again.`;
};

async function parseWeatherResponse(response) {
  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  const code = Number(data?.cod ?? response.status);
  if (!response.ok || (Number.isFinite(code) && code !== 200)) {
    const status = !response.ok ? response.status : code;
    const error = new Error(getWeatherErrorMessage(status));
    error.isApiError = true;
    throw error;
  }

  return data;
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const rawApiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const API_KEY = typeof rawApiKey === "string" ? rawApiKey.trim() : "";

  const getWeather = async () => {
    if (loading) return;

    const trimmedCity = city.trim();
    if (!trimmedCity) {
      alert("Please enter a city name.");
      return;
    }

    if (!API_KEY || API_KEY === "undefined") {
      alert("Invalid or missing OpenWeather API key. Please check your configuration.");
      return;
    }

    setLoading(true);

    try {
      const encodedCity = encodeURIComponent(trimmedCity);
      const encodedKey = encodeURIComponent(API_KEY);

      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${encodedKey}&units=metric`
      );
      const currentData = await parseWeatherResponse(currentRes);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&appid=${encodedKey}&units=metric`
      );
      const forecastData = await parseWeatherResponse(forecastRes);

      if (!Array.isArray(forecastData?.list)) {
        const error = new Error("Unexpected forecast response from weather service.");
        error.isApiError = true;
        throw error;
      }

      setWeather(currentData);
      setForecast(forecastData.list.slice(0, 8));
    } catch (error) {
      if (error?.isApiError) {
        alert(error.message);
      } else {
        alert("Network error: unable to reach the weather service. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };


    return (
  <motion.div
    className="container"
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{
      duration: 0.8,
      ease: "easeOut",
    }}
  >
     <h1>☔ Rain Alert Engine</h1>
      <p className="subtitle">
        Don't get caught in the rain. Check your 5 days forecast.
      </p>

      <SearchBar
        city={city}
        setCity={setCity}
        getWeather={getWeather}
      />
      {loading && <h3>Loading...</h3>}
      {weather && <CurrentWeather weather={weather} />}
      {forecast.length > 0 && (
        <>
          <h2>Rain Alerts for {weather.name}</h2>

          <ForecastList forecast={forecast} />
        </>
      )}
      <Footer />
    </motion.div>
  );
}

export default App;