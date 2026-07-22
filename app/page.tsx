"use client";

import { useState } from "react";
import SearchBox from "@/components/SearchBox";
import WeatherCard from "@/components/WeatherCard";

export default function Home() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function getWeather(city: string) {
    setLoading(true);

    const response = await fetch(`/api/weather?city=${city}`);
    const data = await response.json();

    setWeather(data);
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 bg-sky-100 p-8">
      <h1 className="text-5xl font-bold">Weather App 🌤️</h1>

      <SearchBox onSearch={getWeather} />

      {loading && (
        <p className="text-lg font-medium">Loading weather...</p>
      )}

      {weather && <WeatherCard weather={weather} />}
    </main>
  );
}