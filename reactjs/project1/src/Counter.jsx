import { useState, useEffect } from "react";


function Counter() {
    const [isOpen, setIsOpen] = useState(true);
    useEffect(() => {
  console.log("isOpen changed:", isOpen);
}, [isOpen]);

   
// //     useEffect(() => {
// //         const timer = setInterval(() => {
// //             console.log("Running...");
// //         }, 1000);

// //         return () => {
// //             clearInterval(timer);
// //             console.log("Cleanup done");
// //         };
// //     }, []);

return(
<button onClick={() => setIsOpen(!isOpen)}>
  Toggle
</button>
)
}; 




export default Counter;