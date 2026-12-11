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
- Vercel serverless API proxy keeps the OpenWeather key on the server

## Tech stack
React 19, Vite, CSS3, Framer Motion, React Icons, OpenWeather API, Vercel Serverless Functions.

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
3. Create a local `.env` file using `.env.example` as a template, and set `OPENWEATHER_API_KEY`. Use `vercel dev` to run the Vercel API function locally.
4. For local development with the API proxy, run:
   ```bash
   vercel dev
   ```
5. Create a production build:
   ```bash
   npm run build
   ```

## Deploy on Vercel
- Import this GitHub repository into Vercel.
- Add `OPENWEATHER_API_KEY` under Project Settings → Environment Variables for Preview and Production (and Development if needed).
- Deploy the branch. The API proxy lives at `/api/weather`.

## Screenshot
_Add a current app screenshot here._

## Future improvements
- Hour-by-hour rain timeline and optional notification subscriptions
- Automated tests for API errors and forecast aggregation
- Optional weather alerts by saved city
