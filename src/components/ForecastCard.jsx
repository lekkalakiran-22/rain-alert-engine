function ForecastCard({ item, index, units = "metric" }) {
  const date = new Date(item.dt * 1000);
  const tempUnit = units === "metric" ? "°C" : "°F";
  return <article className="forecast-card">
    <div className="card-header">{index === 0 ? "Today" : date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div>
    <div className="card-body">
      <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt={item.weather[0].description} className="forecast-icon" />
      <p className="desc">{item.weather[0].description}</p>
      <p className="temp">{Math.round(item.max)}{tempUnit} <span>/ {Math.round(item.min)}{tempUnit}</span></p>
      <p className="chance">💧 {Math.round(item.pop * 100)}% rain chance</p>
    </div>
  </article>;
}
export default ForecastCard;