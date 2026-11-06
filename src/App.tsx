import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { Layout } from "./components/layout";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
