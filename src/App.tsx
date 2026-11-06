import { useState } from "react";
import { Button } from "./components/ui/button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="">
      <p className="bg-green-500"> hello</p>
      <Button> Click Me</Button>
    </div>
  );
}

export default App;
