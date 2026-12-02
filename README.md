# Weather Now

A responsive weather app that shows current conditions, wind, humidity, precipitation, and air quality for a searched city. The Express backend requests data from WeatherAPI so the API key is not sent to the browser.

## Project structure

- `frontend/` — HTML, CSS, and browser-side JavaScript
- `backend/` — Express server, WeatherAPI proxy, and npm configuration

## Run locally

1. Install Node.js 18 or newer.
2. Create `backend/.env` and add your WeatherAPI key:

   ```env
   WEATHER_API_KEY=your_weatherapi_key
   ```

3. From the project root, install dependencies and start the app:

   ```sh
   cd backend
   npm install
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000). Search for a city to see its current weather.

The backend endpoint is `GET /api/weather?city=London`. It uses the key from the server environment and returns the weather data to the frontend.

## Deploy

Deploy the whole project to a host that runs Node.js and Express. Start it with `npm start` from `backend`, and set `WEATHER_API_KEY` in the host's environment settings. GitHub Pages only hosts static files and cannot run this backend. Never commit `backend/.env`; it is excluded by Git.
