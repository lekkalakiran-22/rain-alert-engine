import { useCallback, useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import RainAlert from "./components/RainAlert";
import ErrorMessage from "./components/ErrorMessage";
import Footer from "./footer";
import "./App.css";

const CACHE_TTL = 10 * 60 * 1000;
const cacheKey = (city) => `rain-alert-weather:${city.toLowerCase()}`;

async function fetchWeather(city, units = "metric") {
  const key = cacheKey(city);
  const cached = localStorage.getItem(key);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.savedAt < CACHE_TTL && parsed.units === units) return parsed.data;
    } catch { localStorage.removeItem(key); }
  }

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || import.meta.env.VITE_API_KEY;
  if (!apiKey) throw new Error("Weather API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file.");

  const params = new URLSearchParams({ q: city, appid: apiKey, units });
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`),
    fetch(`https://api.openweathermap.org/data/2.5/forecast?${params}`),
  ]);
  const current = await currentRes.json();
  const forecast = await forecastRes.json();

  if (!currentRes.ok || !forecastRes.ok) {
    const code = String(current.cod || forecast.cod || currentRes.status || forecastRes.status);
    if (code === "404") throw new Error("We couldn't find that city. Check the spelling and try again.");
    if (code === "401") throw new Error("OpenWeather API key is invalid or not activated yet. Check your key settings.");
    if (code === "429") throw new Error("Weather API rate limit reached. Please wait a little and try again.");
    throw new Error(current.message || forecast.message || "Weather service is temporarily unavailable.");
  }

  const data = { current, forecast: forecast.list || [] };
  localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), units, data }));
  return data;
}

function groupForecast(list) {
  const days = new Map();
  list.forEach((item) => {
    const day = item.dt_txt.split(" ")[0];
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(item);
  });
  return [...days.entries()].slice(0, 5).map(([date, items]) => {
    const conditions = items.reduce((acc, item) => {
      const condition = item.weather?.[0]?.main || "Clear";
      acc[condition] = (acc[condition] || 0) + 1;
      return acc;
    }, {});
    const mostCommon = Object.keys(conditions).sort((a, b) => conditions[b] - conditions[a])[0];
    return {
      dt: new Date(date).getTime() / 1000,
      date,
      min: Math.min(...items.map((item) => item.main.temp_min)),
      max: Math.max(...items.map((item) => item.main.temp_max)),
      pop: Math.max(...items.map((item) => item.pop || 0)),
      weather: items.find((item) => item.weather?.[0]?.main === mostCommon)?.weather || items[0].weather,
    };
  });
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [units, setUnits] = useState(() => localStorage.getItem("rain-alert-units") || "metric");
  const [recent, setRecent] = useState(() => JSON.parse(localStorage.getItem("rain-alert-recent") || "[]"));

  const loadCity = useCallback(async (name) => {
    const cleanCity = name.trim();
    if (!cleanCity) return;
    setLoading(true);
    setError("");
    try {
      const result = await fetchWeather(cleanCity, units);
      setWeather(result.current);
      setForecast(groupForecast(result.forecast));
      setCity(cleanCity);
      const cities = [cleanCity, ...recent.filter((item) => item.toLowerCase() !== cleanCity.toLowerCase())].slice(0, 5);
      setRecent(cities);
      localStorage.setItem("rain-alert-recent", JSON.stringify(cities));
    } catch (err) {
      setError(err.message || "Unable to load weather. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [units, recent]);

  useEffect(() => {
    if (weather?.name) loadCity(weather.name);
    // Unit changes intentionally reload the current city.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units]);

  const getLocationWeather = () => {
    setError("");
    if (!navigator.geolocation) {
      setError("Location isn't supported by this browser. Search for a city instead.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || import.meta.env.VITE_API_KEY;
        if (!apiKey) throw new Error("Weather API key is missing. Configure VITE_OPENWEATHER_API_KEY.");
        const params = new URLSearchParams({ lat: coords.latitude, lon: coords.longitude, appid: apiKey, units });
        const [currentRes, forecastRes] = await Promise.all([
          fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`),
          fetch(`https://api.openweathermap.org/data/2.5/forecast?${params}`),
        ]);
        if (!currentRes.ok || !forecastRes.ok) throw new Error("Couldn't retrieve weather for your location.");
        const current = await currentRes.json();
        const data = await forecastRes.json();
        setWeather(current);
        setForecast(groupForecast(data.list || []));
        setCity(current.name);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    }, () => {
      setLoading(false);
      setError("Location permission was denied or unavailable. Enter a city to continue.");
    }, { timeout: 10000 });
  };

  const tempUnit = units === "metric" ? "°C" : "°F";
  const rain = weather && forecast.length ? forecast[0].pop : 0;

  return (
    <main className="container">
      <header className="app-header">
        <p className="eyebrow">WEATHER, BEFORE IT SURPRISES YOU</p>
        <h1>☔ Rain Alert Engine</h1>
        <p className="subtitle">Know the forecast. Plan your day. Stay one step ahead of the rain.</p>
      </header>
      <div className="toolbar">
        <SearchBar city={city} setCity={setCity} getWeather={() => loadCity(city)} loading={loading} onLocation={getLocationWeather} />
        <button className="unit-toggle" onClick={() => {
          const next = units === "metric" ? "imperial" : "metric";
          setUnits(next);
          localStorage.setItem("rain-alert-units", next);
        }} aria-label="Toggle temperature units">{tempUnit} / {units === "metric" ? "°F" : "°C"}</button>
      </div>
      {recent.length > 0 && <nav className="recent-cities" aria-label="Recently searched cities">
        <span>Recent:</span>{recent.map((item) => <button key={item} onClick={() => loadCity(item)}>{item}</button>)}
      </nav>}
      <ErrorMessage message={error} />
      {loading && <p className="loading" role="status">Getting the latest weather…</p>}
      {weather && !loading && <>
        <RainAlert probability={rain} city={weather.name} />
        <CurrentWeather weather={weather} units={units} />
        <section className="forecast-section">
          <div className="section-heading"><div><p className="eyebrow">LOOKING AHEAD</p><h2>5-day forecast</h2></div><span>OpenWeather API</span></div>
          <ForecastList forecast={forecast} units={units} />
        </section>
      </>}
      {!weather && !loading && !error && <section className="empty-state"><span>🌦️</span><h2>What’s the weather like?</h2><p>Search a city or use your location to see current conditions and a 5-day forecast.</p></section>}
      <Footer />
    </main>
  );
}

export default App;