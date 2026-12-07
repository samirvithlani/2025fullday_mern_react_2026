import React, { useState } from 'react'

export const UseStateDemo1 = () => {

    var count = 0;
    const[score,setScore] =useState(0)
    //score ---> satte variable..
    //setScore -> function -->it will use for updating value of score variable.
    //0 -->intial value

    const increseCount = ()=>{
        // console.log(x)
        count++;
        console.log("count = ",count)

    }

    const increseScore = ()=>{
        //score++;
        setScore(score+1)
    }


  return (
    <div style={{textAlign:"center"}}>
        <h1>USE STATE DEMO 1</h1>
        <h3>Count = {count}</h3>
        <h3>Score = {score}</h3>
        <button onClick={increseCount}>CLICK</button>
        <br></br>
        <button onClick={increseScore}>SCORE</button>
        {/* <button onClick={()=>{increseCount(10)}}>CLICK 2</button> */}
    </div>
  )
}
