import React from 'react'
import { MyTable } from './MyTable'

export const Table1 = () => {
    const users = [
      {id:1,name:"doom",age:150},
      {id:2,name:"thor",age:1500},
      {id:3,name:"Steve",age:200},
    ]
    var cols = Object.keys(users[0]) //[]
    //var cols = ["id","name","age"]
  return (
    <div style={{textAlign:"center"}}>
        <h1>TABLE 1</h1>

    <MyTable class ="table table-dark" cols = {cols} data ={users}></MyTable>
    </div>
  )
}
