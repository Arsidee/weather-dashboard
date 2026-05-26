# Weather Dashboard

A React + TypeScript weather app that shows current conditions and a 5-day forecast for any city.

**Live Demo:** https://arsidee.github.io/weather-dashboard/

## Features

- Search any city by name
- Current temperature, feels like, humidity, and wind speed
- High/low for the day
- 5-day forecast with weather icons
- Responsive layout

## Tech Stack

- React + TypeScript (Vite)
- OpenWeatherMap API (free tier)
- Axios

## Getting Started

1. Clone the repo and install dependencies:
   ```sh
   npm install
   ```

2. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)

3. Create a `.env` file in the root:
   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. Start the dev server:
   ```sh
   npm run dev
   ```

## Deployment

This project is deployed via GitHub Pages using the `gh-pages` package.

```sh
npm run deploy
```
