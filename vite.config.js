import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { GET as getWeather } from './api/weather.js'
import { GET as getForecast } from './api/forecast.js'

function localWeatherApiPlugin(mode) {
  const env = loadEnv(mode, process.cwd(), 'OPENWEATHER_API_KEY')

  const attachApiMiddleware = (middlewares) => {
    middlewares.use(async (req, res, next) => {
      const url = new URL(req.url || '/', 'http://localhost')
      let handler = null
      if (url.pathname === '/api/weather') handler = getWeather
      else if (url.pathname === '/api/forecast') handler = getForecast

      if (!handler) return next()

      if (req.method !== 'GET') {
        res.statusCode = 405
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Method not allowed.' }))
        return
      }

      try {
        if (!process.env.OPENWEATHER_API_KEY && env.OPENWEATHER_API_KEY) {
          process.env.OPENWEATHER_API_KEY = env.OPENWEATHER_API_KEY
        }
        const webResponse = await handler(new Request(url))
        res.statusCode = webResponse.status
        webResponse.headers.forEach((value, key) => res.setHeader(key, value))
        res.end(await webResponse.text())
      } catch {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Internal server error.' }))
      }
    })
  }

  return {
    name: 'local-weather-api',
    configureServer(server) {
      attachApiMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachApiMiddleware(server.middlewares)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), localWeatherApiPlugin(mode)],
}))
