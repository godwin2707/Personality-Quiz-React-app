import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";
import "../index.css";

const UserForm = () => {
  const { setName } = useContext(UserContext);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setName(input);
      navigate("/quiz");
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Enter your name:</label>
      <input
        id="name"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        required
      />
      <button type="submit">Start Quiz</button>
    </form>
  );
};

export default UserForm;
