import React, { useState } from 'react';
import { FaBolt, FaCalculator, FaLightbulb } from 'react-icons/fa';
import './ElectricityTracker.css';

const ElectricityTracker = ({ setUserData }) => {
  const [monthlyUnits, setMonthlyUnits] = useState('');
  const [dailyUsage, setDailyUsage] = useState([]);
  const [showTips, setShowTips] = useState(false);

  // Carbon emission factor: 0.82 kg CO2 per kWh (average)
  const carbonPerUnit = 0.82;

  const calculateDailyCarbon = () => {
    if (monthlyUnits) {
      const daily = (parseFloat(monthlyUnits) / 30) * carbonPerUnit;
      setDailyUsage([...dailyUsage, {
        date: new Date().toLocaleDateString(),
        units: parseFloat(monthlyUnits) / 30,
        carbon: daily
      }]);
    }
  };

  const energySavingTips = [
    "Switch to LED bulbs - saves 75% energy",
    "Unplug devices when not in use",
    "Use natural light during daytime",
    "Set AC temperature to 24°C for optimal efficiency",
    "Use energy-efficient appliances with 5-star ratings",
    "Run washing machine with full loads only"
  ];

  return (
    <div className="electricity-tracker">
      <div className="tracker-header">
        <FaBolt className="header-icon" />
        <h2>Electricity Carbon Tracker</h2>
      </div>

      <div className="input-section">
        <div className="input-card">
          <h3>Enter Monthly Electricity Usage</h3>
          <div className="input-group">
            <input
              type="number"
              placeholder="Enter units (kWh)"
              value={monthlyUnits}
              onChange={(e) => setMonthlyUnits(e.target.value)}
              className="units-input"
            />
            <span className="unit-label">kWh</span>
          </div>
          
          <button onClick={calculateDailyCarbon} className="calculate-btn">
            <FaCalculator /> Calculate Carbon
          </button>

          {monthlyUnits && (
            <div className="calculation-result">
              <p className="result-label">Monthly Carbon Emission:</p>
              <p className="result-value">
                {(parseFloat(monthlyUnits) * carbonPerUnit).toFixed(2)} kg CO₂
              </p>
              <p className="result-label">Daily Carbon Emission:</p>
              <p className="result-value">
                {((parseFloat(monthlyUnits) / 30) * carbonPerUnit).toFixed(2)} kg CO₂
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="usage-history">
        <h3>Usage History</h3>
        {dailyUsage.length === 0 ? (
          <p className="no-data">No usage data recorded yet</p>
        ) : (
          <div className="history-list">
            {dailyUsage.map((usage, index) => (
              <div key={index} className="history-item">
                <span className="date">{usage.date}</span>
                <span className="units">{usage.units.toFixed(2)} kWh</span>
                <span className="carbon">{usage.carbon.toFixed(2)} kg CO₂</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="tips-section">
        <button 
          onClick={() => setShowTips(!showTips)} 
          className="tips-toggle"
        >
          <FaLightbulb /> Energy Saving Tips
        </button>
        
        {showTips && (
          <div className="tips-list">
            {energySavingTips.map((tip, index) => (
              <div key={index} className="tip-item">
                <span className="tip-number">{index + 1}</span>
                <span className="tip-text">{tip}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="comparison-chart">
        <h3>Your Usage vs Average</h3>
        <div className="chart-bars">
          <div className="bar-item">
            <div className="bar your-usage" style={{height: '60%'}}>
              <span className="bar-label">Your Usage</span>
            </div>
            <span className="bar-value">{monthlyUnits || 0} kWh</span>
          </div>
          <div className="bar-item">
            <div className="bar avg-usage" style={{height: '100%'}}>
              <span className="bar-label">City Average</span>
            </div>
            <span className="bar-value">250 kWh</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElectricityTracker;