import { Skeleton } from "./ui/skeleton";

const block = "rounded-3xl bg-muted/60";

function WeatherSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading weather">
      {/* title row */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-6 w-40 rounded-lg" />
          <Skeleton className="h-4 w-56 rounded-lg" />
        </div>
        <Skeleton className="h-10 w-10 rounded-xl" />
      </div>

      {/* hero + hourly chart */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <Skeleton className={`${block} h-[340px] flex-1`} />
        <Skeleton className={`${block} h-[340px] flex-1`} />
      </div>

      {/* details + forecast */}
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Skeleton className={`${block} h-[300px]`} />
        <Skeleton className={`${block} h-[420px]`} />
      </div>
    </div>
  );
}

export default WeatherSkeleton;
