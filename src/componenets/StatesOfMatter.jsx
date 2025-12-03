import React, { useState, useEffect } from "react";
import ice from "../assets/ice.jpg";
import water from "../assets/water.jpg";
import watervapour from "../assets/watervapour.jpg";
import "./StateOfMatter.css";

const StatesOfMatter = () => {
 const [temperature,setTemperature]=useState(24);
const [state,setState]=useState({sate:"liquid",image:water});


 const increaseTemp=()=>{
    setTemperature(temperature+10 );
 }
 const decreaseTemp=()=>{
    setTemperature(temperature-10);

 }
    const resetTemp=()=>{
      setTemperature(24);
    }
    const currentState=()=>{
      if(temperature>=100){
      setState({state:"gas",image:watervapour});
    }  else if(temperature<=0){
      setState({state:"solid",image:ice});
    } else{
      setState({state:"liquid",image:water});
    }
  };
  useEffect(() => {
    currentState();
  }, [temperature]);


  return (
    <div>
      <div className="container"></div>
      <div className='background'>
      
      <div>Temperature {temperature}</div>
      <button onClick={increaseTemp}>Increase</button>
      <button onClick={decreaseTemp}>Decrease</button>
      <button onClick={resetTemp}>Reset</button>
      <img src={state.image} alt={state.state} height={100} width={100}/>
      <div>State: {state.state}</div>
    </div>
    </div>
  );
};


export default StatesOfMatter;
