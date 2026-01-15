import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

const Header = () => (
  <header className="header">
    <h1>Personality Quiz</h1>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/quiz">Quiz</Link>
    </nav>
  </header>
);

export default Header;
