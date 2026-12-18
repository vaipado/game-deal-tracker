import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import GameDetails from './pages/GameDetails.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="navbar__brand">
            <span>Game Deal Tracker</span>
            <span className="navbar__badge">CheapShark</span>
          </Link>
          <span className="navbar__currency">Preços em dólar (US$)</span>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:id" element={<GameDetails />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;