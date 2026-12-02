import React from "react";
import { Link } from "react-router-dom";

export const HotstarShows = () => {
  const showList = [
    { id: 1, name: "Money Heist" },
    { id: 2, name: "Breaking Bad" },
    { id: 3, name: "Game Of Thrones" },
    { id: 4, name: "Narcos" },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>SHOW LIST</h1>
      {showList.map((show) => {
        return <li>
            <Link to={`/watch/${show.name}`}>{show.name}</Link>
        </li>;
      })}
    </div>
  );
};
