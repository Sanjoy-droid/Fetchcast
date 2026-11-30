import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WeatherData } from "@/api/types";
import { useFavorites } from "@/hooks/use-favorite";
import { toast } from "./ui/toast";

interface FavoriteButtonProps {
  data: WeatherData;
}

export function FavoriteButton({ data }: FavoriteButtonProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const isCurrentlyFavorite = isFavorite(data.coord.lat, data.coord.lon);

  const handleToggleFavorite = () => {
    if (isCurrentlyFavorite) {
      removeFavorite.mutate(`${data.coord.lat}-${data.coord.lon}`);

      toast.add({
        type: "error",
        description: `Removed ${data.name} from Favorites`,
        priority: "high",
      });
    } else {
      addFavorite.mutate({
        name: data.name,
        lat: data.coord.lat,
        lon: data.coord.lon,
        country: data.sys.country,
      });

      toast.add({
        type: "success",
        description: `Added ${data.name} to Favorites`,
        priority: "high",
      });
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggleFavorite}
      aria-label={
        isCurrentlyFavorite ? "Remove from favorites" : "Add to favorites"
      }
      aria-pressed={isCurrentlyFavorite}
      title={isCurrentlyFavorite ? "Remove from favorites" : "Add to favorites"}
      className={`h-10 w-10 rounded-xl border-border/60 backdrop-blur-md transition-all active:scale-90 ${
        isCurrentlyFavorite
          ? "border-yellow-500/40 bg-yellow-500/15 text-yellow-500 hover:bg-yellow-500/25 hover:text-yellow-500"
          : "bg-background/50 hover:bg-background/80"
      }`}
    >
      <Star
        className={`h-4 w-4 transition-transform ${
          isCurrentlyFavorite ? "scale-110 fill-current" : ""
        }`}
      />
    </Button>
  );
}
