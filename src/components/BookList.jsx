import React from "react";
import { MyTable } from "./MyTable";

export const BookList = ({ books,setbooks }) => {

  const cols = Object.keys(books.length >0 && books[0]);
  const deleteHandler = (r) => {
    //alert("delete handler called.." + r?.id);
    setbooks(books.filter((b)=>b.id!=r.id))
  };
  return (
    <div>
      <h1>BOOK LIST</h1>
      <MyTable
        cols={cols}
        data={books}
        actions={[
          {
            lable: "Delete",
            class: "btn btn-danger",
            funName: deleteHandler,
          },
        ]}
      ></MyTable>
    </div>
  );
};
