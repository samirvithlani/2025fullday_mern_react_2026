import React from 'react'

export const MyTable = (props) => {
    //{cols:[]}
  return (
    <table className={props.class || "table"}>
        <thead>
            <tr>
              {
                props.cols.map((c)=>{
                    return<th>{c}</th>
                })
              }  
            </tr>
        </thead>
    </table>
  )
}
