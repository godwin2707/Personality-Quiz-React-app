import React, { useContext } from "react";
import { UserContext } from "./UserContext";
import "../index.css";

const Results = ({ element, artwork }) => {
  const { name } = useContext(UserContext);

  return (
    <div className="results">
      <h2>Congratulations, {name}!</h2>
      <h3>Your element is: {element}</h3>
      {artwork ? (
        <div className="artwork-block">
          <img
            src={artwork.primaryImageSmall}
            alt={artwork.title}
            className="artwork-img"
          />
          <div className="artwork-info">
            <p><strong>Title:</strong> {artwork.title}</p>
            <p><strong>Artist:</strong> {artwork.artistDisplayName || "Unknown"}</p>
            <p><strong>Date:</strong> {artwork.objectDate}</p>
          </div>
        </div>
      ) : (
        <p>Loading artwork...</p>
      )}
    </div>
  );
};

export default Results;
