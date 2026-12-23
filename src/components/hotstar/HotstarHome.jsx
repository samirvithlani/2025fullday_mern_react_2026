import React from 'react'
import { MyButton } from '../MyButton'

export const HotstarHome = () => {
  var buttonTitle ="My Home"

  const nowayHome =()=>{
    alert("no way home")
  }
  return (
    <div style={{textAlign:"center"}}>
        <h1>Hotstar Home</h1>
        {/* <MyButton title = "My Home"></MyButton> */}
        <MyButton funName = {nowayHome} title ={buttonTitle}></MyButton>
    </div>
  )
}
