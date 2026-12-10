import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Home from './components/Home';
import GameDetails from './components/GameDetails';
import Layout from './components/Layout';

// Setup React app with React Router routing

// My two components are basically a complete web page.

createRoot(document.getElementById('root')!).render(
  <StrictMode>

  <BrowserRouter>
    <Routes>
      {/* Layout wraps every page with the navbar and footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/games/:id" element={<GameDetails />} />
      </Route>
    </Routes>
  </BrowserRouter>

  </StrictMode>,
)
