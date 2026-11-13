# Fetchcast

Fast, type-safe weather app built with Vite, React, TypeScript, the OpenWeather API & TanStack Query.

## Stack

- **Bun** runtime & package manager
- **Vite** + **React 19** + **TypeScript**
- **TanStack Query** for fetching, caching & devtools
- **OpenWeather API** for weather data
- **Tailwind CSS v4** + **shadcn/ui** (Base UI) + **Lucide** icons
- **React Router** for routing

## Getting Started

```bash
git clone https://github.com/Sanjoy-droid/Fetchcast.git
cd Fetchcast
bun install
```

Create a `.env` file in the project root:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Get a free key at [openweathermap.org/api](https://openweathermap.org/api).

Run the dev server:

```bash
bun dev
```

## Scripts

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `bun dev`         | Start the Vite dev server     |
| `bun run build`   | Type-check and build for prod |
| `bun run preview` | Preview the production build  |
| `bun run lint`    | Run ESLint                    |

## License

MIT
