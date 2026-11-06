import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { Layout } from "./components/layout";
import { ThemeProvider } from "./context/theme-provider";
import WeatherDashboard from "./pages/weather-dashboard";
import CityPage from "./pages/city-page";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <ThemeProvider defaultTheme="dark">
        <Layout>
          <Routes>
            <Route path="/" element={<WeatherDashboard />} />
            <Route path="/city:cityName" element={<CityPage />} />
          </Routes>
          hello
        </Layout>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
