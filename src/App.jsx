import { useState } from "react";
import UseEffectHook from "./componants/UseEffectHook";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <UseEffectHook />
      </div>
    </>
  );
}

export default App;
