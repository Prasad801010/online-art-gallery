import React, { useState, useContext } from "react";
import { ArtContext } from "../context/ArtContext";
import { useNavigate } from "react-router-dom";

const AddArt = () => {

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [image, setImage] = useState("");

  const { dispatch } = useContext(ArtContext);

  const navigate = useNavigate();

  const handleSubmit = e => {

    e.preventDefault();

    const newArt = {
      id: Date.now(),
      title,
      artist,
      image
    };

    dispatch({
      type: "ADD_ART",
      payload: newArt
    });

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>

      <input
        placeholder="Title"
        onChange={e => setTitle(e.target.value)}
        required
      />

      <br /><br />

      <input
        placeholder="Artist"
        onChange={e => setArtist(e.target.value)}
        required
      />

      <br /><br />

      <input
        placeholder="Image URL"
        onChange={e => setImage(e.target.value)}
        required
      />

      <br /><br />

      <button>Add Art</button>

    </form>
  );
};

export default AddArt;
