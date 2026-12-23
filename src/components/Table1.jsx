import React from 'react'
import { MyTable } from './MyTable'

export const Table1 = () => {
    var cols = ["id","name","age"]
  return (
    <div style={{textAlign:"center"}}>
        <h1>TABLE 1</h1>

    <MyTable class ="table table-dark" cols = {cols}></MyTable>
    </div>
  )
}
