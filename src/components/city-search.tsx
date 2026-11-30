import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { format } from "date-fns";
import {
  Search,
  Loader2,
  Clock,
  Star,
  XCircle,
  MapPin,
  CornerDownLeft,
} from "lucide-react";
import { useLocationSearch } from "@/hooks/use-weather";
import { useSearchHistory } from "@/hooks/use-search-history";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorite";

const itemClass =
  "group gap-3 rounded-xl px-3 py-2.5 data-[selected=true]:bg-primary/10";

const iconWrap = "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg";

export function CitySearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const { data: locations, isLoading } = useLocationSearch(query);
  const { favorites } = useFavorites();
  const { history, clearHistory, addToHistory } = useSearchHistory();

  // Ctrl/Cmd + K to open
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelect = (cityData: string) => {
    const [lat, lon, name, country] = cityData.split("|");

    addToHistory.mutate({
      query,
      name,
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      country,
    });

    setOpen(false);
    setQuery("");
    navigate(`/city/${name}?lat=${lat}&lon=${lon}`);
  };

  const showSearching = query.length > 2 && isLoading;
  const hasResults = !!locations && locations.length > 0;

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="h-10 w-full justify-start gap-2 rounded-xl border-border/60 bg-background/50 px-3 text-sm font-normal text-muted-foreground backdrop-blur-md transition-colors hover:bg-background/80 md:w-64 lg:w-80"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="flex-1 truncate text-left">Search cities...</span>
        <kbd className="pointer-events-none hidden select-none items-center gap-1 rounded-md border border-border/60 bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium sm:inline-flex">
          Ctrl K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command className="rounded-2xl bg-background/95 backdrop-blur-xl">
          <CommandInput
            placeholder="Search for a city..."
            value={query}
            onValueChange={setQuery}
          />

          <CommandList className="max-h-[420px] p-2">
            {query.length > 2 && !isLoading && !hasResults && (
              <CommandEmpty>
                <div className="flex flex-col items-center gap-2 py-6 text-muted-foreground">
                  <MapPin className="h-6 w-6" />
                  <p className="text-sm">No cities found for “{query}”</p>
                </div>
              </CommandEmpty>
            )}

            {showSearching && (
              <div className="flex items-center justify-center gap-2 p-6 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching...
              </div>
            )}

            {/* Search Results */}
            {hasResults && (
              <CommandGroup heading="Suggestions">
                {locations.map((location) => (
                  <CommandItem
                    key={`${location.lat}-${location.lon}`}
                    value={`${location.lat}|${location.lon}|${location.name}|${location.country}`}
                    onSelect={handleSelect}
                    className={itemClass}
                  >
                    <span className={`${iconWrap} bg-sky-500/15 text-sky-500`}>
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium leading-tight">
                        {location.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {[location.state, location.country]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    </div>
                    <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]:opacity-100" />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}

            {/* Favorites */}
            {favorites.length > 0 && (
              <>
                {hasResults && <CommandSeparator className="my-2" />}
                <CommandGroup heading="Favorites">
                  {favorites.map((city) => (
                    <CommandItem
                      key={city.id}
                      value={`${city.lat}|${city.lon}|${city.name}|${city.country}`}
                      onSelect={handleSelect}
                      className={itemClass}
                    >
                      <span
                        className={`${iconWrap} bg-yellow-500/15 text-yellow-500`}
                      >
                        <Star className="h-4 w-4 fill-current" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium leading-tight">
                          {city.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {[city.state, city.country]
                            .filter(Boolean)
                            .join(", ")}
                        </p>
                      </div>
                      <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]:opacity-100" />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}

            {/* Recent Searches */}
            {history.length > 0 && (
              <>
                <CommandSeparator className="my-2" />
                <CommandGroup>
                  <div className="flex items-center justify-between px-2 pb-1 pt-1">
                    <p className="text-xs font-medium text-muted-foreground">
                      Recent Searches
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 gap-1 rounded-lg px-2 text-xs text-muted-foreground"
                      onClick={() => clearHistory.mutate()}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Clear
                    </Button>
                  </div>
                  {history.map((item) => (
                    <CommandItem
                      key={item.id}
                      value={`${item.lat}|${item.lon}|${item.name}|${item.country}`}
                      onSelect={handleSelect}
                      className={itemClass}
                    >
                      <span
                        className={`${iconWrap} bg-muted text-muted-foreground`}
                      >
                        <Clock className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium leading-tight">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {[item.state, item.country]
                            .filter(Boolean)
                            .join(", ")}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {format(item.searchedAt, "MMM d, h:mm a")}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
