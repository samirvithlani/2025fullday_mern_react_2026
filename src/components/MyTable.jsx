import React from 'react'

export const MyTable = (props) => {
    //{cols:[],data:[{},{},{},{}]}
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
        <tbody>
              {
                props.data.map((r)=>{ 
                  return <tr>
                    {
                      props.cols.map((d)=>{ 
                        return<td>{r[d]}</td>
                      })
                    }
                  </tr>
                })
              }
        </tbody>
    </table>
  )
}
