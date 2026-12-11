import React, { useState } from "react";

export const StudentList = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "raj", age: 23 },
    { id: 2, name: "jay", age: 24 },
    { id: 3, name: "parth", age: 25 },
    { id: 4, age: 21 },
    { id: 5, name: "vijay", age: 22 },
  ]);
  const deleteUser = (id)=>{
    //id =1
    //alert(id)
    // const studentsAfterDelete = students.filter((stu)=>stu.id!=id)
    // console.log(studentsAfterDelete)
    // setStudents(studentsAfterDelete) //updated new array

    setStudents(students.filter((stu)=>stu.id!=id))
  }

  const sortData = ()=>{
    students.sort((a,b)=>a.age-b.age)
    //setStudents(dataAfterSort)
    setStudents([...students])
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Student LIst</h1>
      <button className="btn btn-primary" onClick={sortData}>SORT</button>
      <h2>{students.length ==0 && "No records found"}</h2>
      <table className="table table-dark">
        <thead>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>AGE</th>
                <th>ACTION</th>
            </tr>
        </thead>
        <tbody>
            {
                students.map((stu)=>{
                    return<tr>
                        <td>{stu.id}</td>
                        <td>{stu.name?.toUpperCase()}</td>
                        <td>{stu.age}</td>
                        <td>
                            <button onClick={()=>{deleteUser(stu.id)}} className="btn btn-danger">DLEETE</button>
                        </td>
                    </tr>
                })
            }
        </tbody>
      </table>
    </div>
  );
};
