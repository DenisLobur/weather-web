import './App.css';
import { useState } from 'react';
import {BrowserRouter as Router, Link, Route, Routes} from "react-router-dom";
import TodayView from "./TodayView";
import ForecastView from "./ForecastView";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="nav-bar">
          <Link to="/" className="nav-link">Today</Link>
          <Link to="/forecast" className="nav-link">Forecast</Link>
        </nav>
        <Routes>
          <Route path="/" element={<MainScreen />} />
          <Route path="/today" element={<TodayView />} />
          <Route path="/forecast" element={<ForecastView />} />
        </Routes>
      </div>
    </Router>
  );
}

function MainScreen() {
  const [city, setCity] = useState('');
  const [displayMessage, setDisplayMessage] = useState('');

  const handleOkClick = () => {
    if (city.trim()) {
      setDisplayMessage(`You're in ${city} now`);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleOkClick();
    }
  };

  return (
    <div className="main-screen">
      <h1>Weather App</h1>
      <div className="city-input-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          className="city-input"
        />
        <button onClick={handleOkClick} className="ok-button">
          OK
        </button>
      </div>
      {displayMessage && (
        <div className="display-message">
          {displayMessage}
        </div>
      )}
    </div>
  );
}

export default App;
