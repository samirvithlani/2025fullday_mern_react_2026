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
              {
                props.actions && <th>ACTION</th>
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
                    {
                      props.actions && (
                        <td>
                          {
                            props.actions.map((a)=>{
                              return<button onClick={()=>{a.funName(r)}} className={a.class}>
                                  {a.lable}
                              </button>
                            })
                          }
                        </td>
                      )
                    }

                    
                  </tr>
                })
              }
        </tbody>
    </table>
  )
}
