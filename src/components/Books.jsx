import React, { useState } from 'react'
import { BookList } from './BookList';
import { CreateBook } from './CreateBook';

export const Books = () => {
    const [books, setbooks] = useState([
    { id: 1, name: "The Alchemist", price: 299, author: "Paulo Coelho" },
    { id: 2, name: "Atomic Habits", price: 450, author: "James Clear" },
    { id: 3, name: "Rich Dad Poor Dad", price: 350, author: "Robert Kiyosaki" },
    { id: 4, name: "The Psychology of Money", price: 399, author: "Morgan Housel" },
    { id: 5, name: "Ikigai", price: 250, author: "Hector Garcia" },
    { id: 6, name: "Think and Grow Rich", price: 320, author: "Napoleon Hill" },
    { id: 7, name: "Wings of Fire", price: 275, author: "A.P.J. Abdul Kalam" },
    { id: 8, name: "The Power of Habit", price: 400, author: "Charles Duhigg" },
    { id: 9, name: "Deep Work", price: 380, author: "Cal Newport" },
    { id: 10, name: "The 5 AM Club", price: 299, author: "Robin Sharma" }
]);
  return (
    <div style={{textAlign:"center"}}>
        <h1>BOOKS COMPONENT</h1>
        <CreateBook books={books} setbooks={setbooks}></CreateBook>
        <BookList books={books} setbooks={setbooks}></BookList>
    </div>
  )
}
