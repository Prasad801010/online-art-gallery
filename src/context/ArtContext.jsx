import React, { createContext, useReducer, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const ArtContext = createContext();

const artReducer = (state, action) => {
  switch (action.type) {

    case "ADD_ART":
      return [...state, action.payload];

    case "DELETE_ART":
      return state.filter(art => art.id !== action.payload);

    default:
      return state;
  }
};

export const ArtProvider = ({ children }) => {

  const [storedArt, setStoredArt] = useLocalStorage("artworks", []);

  const [state, dispatch] = useReducer(artReducer, storedArt);

  useEffect(() => {
    setStoredArt(state);
  }, [state]);

  return (
    <ArtContext.Provider value={{ state, dispatch }}>
      {children}
    </ArtContext.Provider>
  );
};
