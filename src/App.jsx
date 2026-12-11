import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import "./App.css";
import Footer from "./footer";
import { motion } from "framer-motion";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const[loading, setLoading]=useState(false);

 const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const getWeather = async () => {
    if (city.trim()==="") {
      SetError("please Enter a city");
     return;
    }
    if (!city.trim()) return;
    setLoading(true)

    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const currentData = await currentRes.json();

      if (currentData.cod !== 200) {
        alert("City not found");
        return;
      }

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      const forecastData = await forecastRes.json();

      setWeather(currentData);
      setForecast(forecastData.list.slice(0, 8));
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally{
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