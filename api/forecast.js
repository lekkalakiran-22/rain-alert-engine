import { proxyOpenWeather } from "./_openweather.js";

export async function GET(request) {
  return proxyOpenWeather(request, "forecast");
}
