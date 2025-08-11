import { useEffect, useState } from "react";

const UseEffectHook = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Redering..")
  });

  const countOperation = () => {
    setCount((prev)=> prev+1)
  };
  return (
    <>
      <div>
        <h3>Use Effect Hook Function {count}</h3>
        <button onClick={countOperation}>Count</button>
      </div>
    </>
  );
};

export default UseEffectHook;
