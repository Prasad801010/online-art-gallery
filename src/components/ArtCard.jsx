import React, { useContext } from "react";
import { ArtContext } from "../context/ArtContext";
import { Link } from "react-router-dom";

const ArtCard = ({ art }) => {

  const { dispatch } = useContext(ArtContext);

  const cardStyle = {
    border: "1px solid #ddd",
    padding: "10px",
    width: "250px"
  };

  return (
    <div style={cardStyle}>

      <img
        src={art.image}
        alt={art.title}
        width="100%"
        height="200"
      />

      <h3>{art.title}</h3>

      <p>{art.artist}</p>

      <Link to={`/art/${art.id}`}>
        View
      </Link>

      <br />

      <button
        onClick={() =>
          dispatch({
            type: "DELETE_ART",
            payload: art.id
          })
        }
      >
        Delete
      </button>

    </div>
  );
};

export default ArtCard;
