import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import '../styles/MainContent.css';

const MainContent = () => {
  return (
    <main className="main-content">
      <div className="content-container" data-testid="content-container">
        {/* Left Column */}
        <div className="content-column">
          <div className="left-section">
            <h2>Product Prices</h2>
            <div className="button-group">
              <Button variant="grey">Price Forecasts</Button>
            </div>
          </div>

          <div className="left-section">
            <h2>Value Streams</h2>
            <div className="button-group">
              <Button variant="grey">Land</Button>
              <Link to="/cattle" style={{ textDecoration: 'none' }}>
                <Button variant="green">Cattle</Button>
              </Link>
              <Button variant="grey">Crops</Button>
              <Button variant="grey">Other Income</Button>
            </div>
          </div>

          <div className="left-section">
            <h2>Costs</h2>
            <div className="button-group">
              <Button variant="grey">Overhead</Button>
              <Button variant="grey">Other Expenses</Button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="content-column">
          <div className="right-section">
            <h2>Scenarios</h2>
            <div className="button-group">
              <Button variant="green">Scenario Set-Up</Button>
            </div>
          </div>

          <div className="right-section">
            <h2>Results</h2>
            <div className="button-group">
              <Button variant="green">Run Analysis</Button>
              <Button variant="green">Saved Results</Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
