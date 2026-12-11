import React, { useState } from 'react'

export const InputDemo1 = () => {
    const [name, setname] = useState("")
    const [age, setage] = useState("")
    const [isClicked, setisClicked] = useState(false)

    const nameHandler = (event)=>{

        //console.log(event)
        console.log(event.target.value)
        setname(event.target.value)
    }

  return (
    <div style={{textAlign:"center"}}>
        <h1>INPUT DEMO 1</h1>
        <div>
            <label>NAME:</label>
            <input onChange={(event)=>{nameHandler(event)}} type='text' placeholder='enter name'></input>
            {/* {name} */}
        </div>
        <div>
            <label>AGE</label>
            <input type='text' onChange={(event)=>{setage(event.target.value)}}></input>
            {/* {age} */}
        </div>
        <div>
            <button onClick={()=>{setisClicked(true)}} className='btn btn-info'>DISPLAY</button>
        </div>
        {
            isClicked == true  &&  <div>
            <h1>OUTPUT</h1>
            <h1>NAME = {name}</h1>
            <h2>AGE = {age}</h2>
        </div>
        }
        
    </div>
  )
}
