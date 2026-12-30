import React, { useState } from 'react'

export const CreateBook = (props) => {
    const [id, setid] = useState("")
    const [name, setname] = useState("")
    const [price, setprice] = useState("")
    const [author, setauthor] = useState("")

    const addbook  = ()=>{
        
        const bookObj = {
            id:id,
            name:name,
            price:price,
            author:author
        }
        console.log("book object",bookObj)
        //console.log( props.books.push(bookObj)) //push function return number
        //spread operators
        props.setbooks([...props.books,bookObj])
    }
  return (
    <div>
        <h1>ADD book</h1>
        <div>
            <label>ID : </label>
            <input type='text' placeholder='enter id' onChange={(event)=>setid(event.target.value)}></input>
        </div>
        <div>
            <label>NAME : </label>
            <input type='text' placeholder='enter id' onChange={(event)=>setname(event.target.value)}></input>
        </div>
        <div>
            <label>PRICE : </label>
            <input type='text' placeholder='enter id' onChange={(event)=>setprice(event.target.value)}></input>
        </div>
        <div>
            <label>AUTHOR : </label>
            <input type='text' placeholder='enter id' onChange={(event)=>setauthor(event.target.value)}></input>
        </div>
        <div>
            <button className='btn btn-primary' onClick={addbook}>ADD</button>
        </div>
    </div>
  )
}
