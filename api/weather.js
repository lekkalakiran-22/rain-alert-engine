export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed" });
  }
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) return res.status(500).json({ message: "Weather API key is not configured on the server." });
  const { kind, city, lat, lon, units = "metric" } = req.query;
  const endpoint = kind === "current" ? "weather" : kind === "forecast" ? "forecast" : null;
  if (!endpoint) return res.status(400).json({ message: "Invalid weather request type." });
  if ((!city || !String(city).trim()) && (lat == null || lon == null)) return res.status(400).json({ message: "Provide a city or location coordinates." });
  const params = new URLSearchParams({ appid: apiKey, units: String(units) });
  if (city) params.set("q", String(city).trim());
  if (lat != null && lon != null) { params.set("lat", String(lat)); params.set("lon", String(lon)); }
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/${endpoint}?${params}`);
    return res.status(response.status).json(await response.json());
  } catch {
    return res.status(502).json({ message: "Could not connect to the OpenWeather service." });
  }
}
