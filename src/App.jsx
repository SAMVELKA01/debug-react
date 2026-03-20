import { useState } from "react";
import User from "./components/User";
import Counter from "./components/Counter";

function App() {
  const [name, setName] = useState("Samuel");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Debug React App ✅</h1>

      {/* Props correctement envoyée */}
      <User username={name} />

      <Counter />
    </div>
  );
}

export default App;