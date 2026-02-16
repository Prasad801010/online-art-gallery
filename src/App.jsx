import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddArt from "./pages/AddArt";
import ArtDetails from "./pages/ArtDetails";

import { ArtProvider } from "./context/ArtContext";

function App() {
  return (
    <ArtProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddArt />} />
          <Route path="/art/:id" element={<ArtDetails />} />
        </Routes>

      </BrowserRouter>
    </ArtProvider>
  );
}

export default App;

