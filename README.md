# Rain Alert Engine

A responsive React weather dashboard that shows current conditions, rain probability, and a 5-day forecast for a searched city or your current location.

**Live demo:** https://rain-alert-engine.vercel.app/

## Features
- Current weather, feels-like temperature, humidity, wind, sunrise and sunset
- Five-day forecast aggregated from OpenWeather API 3-hour forecast data
- Rain probability alert banner
- City search, browser geolocation, and recent city shortcuts
- Celsius/Fahrenheit toggle saved in local storage
- Ten-minute per-city weather cache to reduce repeat API requests
- Responsive layout and accessible status/error announcements

## Tech stack
React 19, Vite, CSS3, Framer Motion, React Icons, OpenWeather API, Vercel.

## Run locally
1. Clone the repository and enter the project:
   ```bash
   git clone https://github.com/lekkalakiran-22/rain-alert-engine.git
   cd rain-alert-engine
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and add your own OpenWeather API key:
   ```env
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Create a production build:
   ```bash
   npm run build
   ```

## Screenshot
_Add a current app screenshot here._

## Future improvements
- Serverless API proxy so the API key is not shipped to the browser
- Hour-by-hour rain timeline and optional notification subscriptions
- Automated tests for API errors and forecast aggregation