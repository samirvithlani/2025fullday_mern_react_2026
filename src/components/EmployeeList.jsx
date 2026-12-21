import React from 'react'

//props is not keyword
export const EmployeeList = (props) => {
  console.log("employeelist props",props)
  //{title:"",y:"",emp:{},test:function,compnay:""}
  return (
    <div>
        <h1>EmployeeList</h1>
        <h1>TITLE = {props.title}</h1>
        <h3>Year = {props.y}</h3>
        <h3>EMployee Name = {props.emp.name}</h3>
        <h3>EMployee POST = {props.emp.post}</h3>
        <h3>Compnay  = {props.compnay}</h3>
        <button onClick={()=>{props.test()}}>TEST</button>
        <br></br>
        <button onClick={()=>{props.setcompnay("INFOSYS")}}>CHANGE</button>
    </div>
  )
}
