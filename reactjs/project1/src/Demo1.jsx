
import { useEffect, useState } from 'react'
function Demo1() {
    const [count, setCount] = useState(0); 
    const [val, setVal] = useState(0);
    useEffect(
        () => {
            console.log("haii")
        }, [count,val]
    )
    useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  return () => {
    clearInterval(timer);
    console.log("Cleanup done");
  };
}, []);

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>{count}</button>
            <button onClick={() => setVal(val + 1)}>{val}</button>

        </div>
    )
}

export default Demo1
