import React, { useState } from "react";


// function ToggleSwitch(){

//      const [isOn,setIsOn]  = useState(false);
//      return(
//           <>
//                <h3>Toggle Switch Component</h3>
//                <br />
//                <button onClick={()=>{setIsOn(true)}}>ON</button>
//                <button onClick={()=>{setIsOn(false)}}>Off</button>
//                <br />
//                {isOn && <h3 style={{color:'red'}}>The switch is ON</h3>}

//           </>
//      )
// }


function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn((prev) => !prev);
  };

  return (
    <div
      onClick={handleToggle}
      style={{
        width: "60px",
        height: "30px",
        borderRadius: "30px",
        backgroundColor: isOn ? "green" : "#ccc",
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        padding: "4px",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          backgroundColor: "white",
          transform: isOn ? "translateX(28px)" : "translateX(0)",
          transition: "0.3s",
        }}
      ></div>
    </div>
  );
}


export default ToggleSwitch