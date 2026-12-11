import ForecastCard from "./ForecastCard";
function ForecastList({ forecast, units }) {
  return <div className="forecast-container">{forecast.map((item, index) => <ForecastCard key={item.date || item.dt} item={item} index={index} units={units} />)}</div>;
}
export default ForecastList;