import React, { useState } from 'react'
import { EmployeeList } from './EmployeeList'

export const Employees = () => {
  const [compnay, setcompnay] = useState("TCS")
  var title = "Emp Management"
  var year = 2026
  var emp = {id:101,name:"raj",post:"CEO"}
  //array..

  const test =()=>{
    alert("test called in employees component...")
  }

  return (
    <div style={{textAlign:"center"}}>
        <h1>EMPLOYEES</h1>
        <EmployeeList 
        title = {title} 
        y ={year} 
        emp={emp} 
        test={test} 
        compnay={compnay} 
        setcompnay={setcompnay}></EmployeeList>
    </div>
  )
}
