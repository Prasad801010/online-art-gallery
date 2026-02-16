import React, { useContext } from "react";
import { ArtContext } from "../context/ArtContext";
import ArtCard from "../components/ArtCard";

const Home = () => {

  const { state } = useContext(ArtContext);

  const galleryStyle = {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    padding: "20px"
  };

  return (
    <div style={galleryStyle}>

      {state.length === 0 ? (
        <h2>No artwork found</h2>
      ) : (
        state.map(art => (
          <ArtCard key={art.id} art={art} />
        ))
      )}

    </div>
  );
};

export default Home;
