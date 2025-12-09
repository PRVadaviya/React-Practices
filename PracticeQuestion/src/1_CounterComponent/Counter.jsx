import React, { useState } from "react";

function Counter(){

     const [count,setCount] = useState(0);

     return(
          <>
               <h3>Counter Component</h3>
               <button onClick={()=>{setCount(count+1)}}>Positive</button>
               <br />
               <button onClick={()=>{setCount(count-1)}}>Negative</button>
               <br />
               <h3>Counter is {count}</h3>
          </>
     )
}

export default Counter;