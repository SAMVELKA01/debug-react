import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // Bonne pratique React
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Compteur : {count}</h2>
      <button onClick={increment}>Ajouter</button>
    </div>
  );
}

export default Counter;