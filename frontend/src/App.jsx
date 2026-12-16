import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Rota futura para os detalhes do jogo */}
        {/* <Route path="/game/:id" element={<GameDetails />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;