import React from "react";
import { Link } from "react-router-dom";
import { MyButton } from "../MyButton";
import { MyCard } from "../MyCard";
import royalLogo from "../../assets/images/royal_logo.png"

export const HotstarMovis = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>HotstarMovies - Movie List</h1>
      <ul>
        <li>
          <Link to="/watch/dhurandhar">Dhurandhar</Link>
        </li>
        <li>
          <Link to="/watch/12th fail">12Th Fail</Link>
        </li>
        <li>
          <Link to="/watch/ramayana">Ramayana</Link>
        </li>
        
      </ul>

      <MyButton class="btn btn-danger" title="watch"></MyButton>
      <MyCard>
        <p>Hello this is first card</p>
        <img src={royalLogo}></img>
      </MyCard>
    </div>
  );
};
