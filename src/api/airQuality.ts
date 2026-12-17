export interface AirQuality {
  main: { aqi: 1 | 2 | 3 | 4 | 5 };
  components: { pm2_5: number };
}

export async function getAirQuality(
  lat: number,
  lon: number,
): Promise<AirQuality> {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${key}`,
  );
  if (!res.ok) throw new Error(`Air quality request failed: ${res.status}`);

  const data: { list: AirQuality[] } = await res.json();
  if (!data.list[0]) throw new Error("No air quality data");
  return data.list[0];
}
