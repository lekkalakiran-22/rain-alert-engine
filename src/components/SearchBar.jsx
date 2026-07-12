import { motion } from "framer-motion";
function SearchBar({ city, setCity, getWeather }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <motion.button
  whileHover={{
    scale: 1.05
  }}
  whileTap={{
    scale: 0.95
  }}
  onClick={getWeather}
>
  Check Forecast
</motion.button>
    </div>
  );
}

export default SearchBar;