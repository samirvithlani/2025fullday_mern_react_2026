import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <a class="navbar-brand" href="#">
        Navbar
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav mr-auto">
          <li class="nav-item active">
            <Link class="nav-link" to="/home">
              Home
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/movies">
              Movies
            </Link>
          </li>
          {/* <li class="nav-item">
            <Link class="nav-link" to="/shows">
              Shows
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/teams">
              Teams
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/usestatedemo1">
              Use StateDemo1
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/usestatedemo2">
              Use StateDemo2
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/studentlist">
              Student List
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/inputdemo1">
              INPUT DEMO 1
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/employees">
              Employees
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/table1">
              Table1
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/table2">
              Table2
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/books">
              Books
            </Link>
          </li> */}
          <li class="nav-item">
            <Link class="nav-link" to="/formdemo1">
              FOrm Demo 1
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
