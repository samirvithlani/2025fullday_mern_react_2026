import React from 'react'

export const MyCard = ({children}) => {
  return (
    <div style={{height:"200px",
    width:"200px",
    backgroundColor:"white",
    border:"1px solid black"}} className='card'>
        {children}
    </div>
  )
}
