import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import MainContent from './components/MainContent';
import CattleGroupsList from './pages/CattleGroupsList';
import CattleGroupDefinition from './pages/CattleGroupDefinition';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Navigation />
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/cattle" element={<CattleGroupsList />} />
          <Route path="/cattle/new" element={<CattleGroupDefinition />} />
          <Route path="/cattle/edit/:id" element={<CattleGroupDefinition />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
