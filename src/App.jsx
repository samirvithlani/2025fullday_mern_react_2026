import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Content } from "./components/Content";
import { Match } from "./components/Match";
import { MapDemo1 } from "./components/MapDemo1";
import { MapDemo2 } from "./components/MapDemo2";
import { MapDemo3 } from "./components/MapDemo3";
import { MapDemo4 } from "./components/MapDemo4";
import { Route, Router, Routes } from "react-router-dom";
import { HotstarHome } from "./components/hotstar/HotstarHome";
import { HotstarMovis } from "./components/hotstar/HotstarMovis";
import { HotstarDashboard } from "./components/hotstar/HotstarDashboard";
import { Navbar } from "./components/Navbar";
import { Error404 } from "./components/Error404";
import { Watch } from "./components/hotstar/Watch";
import { HotstarShows } from "./components/hotstar/HotstarShows";
import { Teams } from "./components/Teams";
import { TeamDetail } from "./components/TeamDetail";
import { UseStateDemo1 } from "./components/UseStateDemo1";
import { UseStateDemo2 } from "./components/UseStateDemo2";
import { StudentList } from "./components/StudentList";
import { InputDemo1 } from "./components/InputDemo1";
import { Employees } from "./components/Employees";
import { Table1 } from "./components/Table1";
import { Table2 } from "./components/Table2";
import { Books } from "./components/Books";
import { FormDemo1 } from "./components/FormDemo1";
//import './App.css'

function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<HotstarDashboard />}></Route>
        <Route path="/home" element={<HotstarHome />}></Route>
        <Route path="/movies" element={<HotstarMovis />}></Route>
        <Route path="/shows" element={<HotstarShows />}></Route>
        <Route path="/watch/:name" element={<Watch />}></Route>
        <Route path="/teamdetail/:id" element={<TeamDetail />}></Route>
        <Route path="/teams" element={<Teams />}></Route>
        <Route path="/usestatedemo1" element={<UseStateDemo1 />}></Route>
        <Route path="/usestatedemo2" element={<UseStateDemo2 />}></Route>
        <Route path="/studentlist" element={<StudentList />}></Route>
        <Route path="/inputdemo1" element={<InputDemo1 />}></Route>
        <Route path="/employees" element = {<Employees/>}></Route>
        <Route path="/table1" element = {<Table1/>}></Route>
        <Route path="/table2" element = {<Table2/>}></Route>
        <Route path="/books" element = {<Books/>}></Route>
        <Route path="/formdemo1" element = {<FormDemo1/>}></Route>


        {/* <Route path='/*' element ={<h1>ERROR 404</h1>}></Route> */}
        <Route path="/*" element={<Error404 />}></Route>
      </Routes>
    </div>
  );
}

export default App;
