import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ArtContext } from "../context/ArtContext";

const ArtDetails = () => {

  const { id } = useParams();

  const { state } = useContext(ArtContext);

  const art = state.find(
    item => item.id === Number(id)
  );

  if (!art) return <h2>Art not found</h2>;

  return (
    <div style={{ padding: "20px" }}>

      <img
        src={art.image}
        width="400"
      />

      <h2>{art.title}</h2>

      <p>{art.artist}</p>

    </div>
  );
};

export default ArtDetails;
