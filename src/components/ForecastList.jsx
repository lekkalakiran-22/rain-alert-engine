import ForecastCard from "./ForecastCard";

function ForecastList({ forecast }) {
  return (
    <div className="forecast-container">
      {forecast.map((item, index) => (
        <ForecastCard
          key={item.dt}
          item={item}
          index={index}
        />
      ))}
    </div>
  );
}

export default ForecastList;