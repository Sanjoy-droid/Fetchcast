import { Link } from "react-router";
import { CloudSun } from "lucide-react";
import { CitySearch } from "./city-search";
import { ModeToggle } from "./mode-toggle";

const Header = () => {
  return (
    <header className="sticky top-3 z-50 px-4">
      <div className="container mx-auto flex h-14 items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background/60 px-3 shadow-lg shadow-black/5 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-md shadow-sky-500/30">
            <CloudSun className="h-5 w-5" />
          </div>
          <span className="hidden text-lg font-semibold tracking-tight sm:inline">
            Fetchcast
          </span>
        </Link>

        <div className="flex flex-1 justify-end">
          <CitySearch />
        </div>
        <ModeToggle />
      </div>
    </header>
  );
};

export default Header;
