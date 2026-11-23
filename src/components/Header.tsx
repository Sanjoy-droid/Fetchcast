import { CitySearch } from "./city-search";

import { CloudSun } from "lucide-react";
import { ModeToggle } from "./mode-toggle";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <a href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <CloudSun className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Fetchcast
          </span>
        </a>

        <div className="flex flex-1 justify-end">
          <CitySearch />
        </div>
        <ModeToggle />
      </div>
    </header>
  );
};

export default Header;
