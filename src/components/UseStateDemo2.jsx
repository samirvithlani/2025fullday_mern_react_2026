import React, { useState } from 'react'

export const UseStateDemo2 = () => {
    const[loading,setLoading] = useState(true)
    const stopLoader = ()=>{
        if(loading==true){
            setLoading(false)
        }
        else{
            setLoading(true)
        }
    }
  return (
    <div style={{textAlign:"center"}}>
        <h2>UseStateDemo2</h2>
        <button onClick={stopLoader}>{loading == false ?"START":"STOP"}</button>
        <h1>{loading == true?"Loading...":""}</h1>
    </div>
  )
}
