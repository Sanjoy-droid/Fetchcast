import type { AirQuality } from "@/api/airQuality";

const LEVELS = {
  1: { label: "Good", color: "#22c55e" },
  2: { label: "Fair", color: "#84cc16" },
  3: { label: "Moderate", color: "#eab308" },
  4: { label: "Poor", color: "#f97316" },
  5: { label: "Very Poor", color: "#ef4444" },
} as const;

export function AirQualityCard({ data }: { data: AirQuality }) {
  const { aqi } = data.main;
  const { label, color } = LEVELS[aqi];

  return (
    <section className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-lg shadow-black/5 backdrop-blur-xl">
      <h2 className="text-xl font-semibold tracking-tight">Air Quality</h2>
      <p className="text-sm text-muted-foreground">Pollution right now</p>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border/60 p-4">
          <p className="text-sm text-muted-foreground">AQI {aqi}/5</p>
          <p className="text-lg font-semibold" style={{ color }}>
            {label}
          </p>
        </div>
        <div className="rounded-2xl border border-border/60 p-4">
          <p className="text-sm text-muted-foreground">PM2.5</p>
          <p className="text-lg font-semibold">{data.components.pm2_5} μg/m³</p>
        </div>
      </div>
    </section>
  );
}
