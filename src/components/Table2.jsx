import React from 'react'
import { MyTable } from './MyTable'

export const Table2 = () => {
    var cols = ["id","firstname","lastname","city","salary"]
  return (
    <div>
        <h1>TABle 2</h1>
    <MyTable cols={cols}></MyTable>
    </div>
  )
}
