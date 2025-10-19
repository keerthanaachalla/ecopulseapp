// src/COMPONENTS/Transport/TransportTracker.js

import React, { useState } from 'react';
import { FaBus, FaCar, FaBicycle, FaWalking, FaTrain, FaMotorcycle, FaMapMarkerAlt } from 'react-icons/fa';
import './TransportTracker.css';


const TransportTracker = ({ setUserData }) => {
    const [selectedMode, setSelectedMode] = useState('');
    const [distance, setDistance] = useState('');
    const [journeys, setJourneys] = useState([]);
    const [showMap, setShowMap] = useState(false);

    // Emission factors (in kg CO2e per km)
    const transportModes = [
        { name: 'Walk', icon: FaWalking, carbon: 0, color: '#4CAF50' },
        { name: 'Bicycle', icon: FaBicycle, carbon: 0, color: '#8BC34A' },
        { name: 'Bus', icon: FaBus, carbon: 0.089, color: '#2196F3' },
        { name: 'Train', icon: FaTrain, carbon: 0.041, color: '#9C27B0' },
        { name: 'Motorcycle', icon: FaMotorcycle, carbon: 0.103, color: '#FF9800' },
        { name: 'Car', icon: FaCar, carbon: 0.171, color: '#F44336' }
    ];

    // Function to add the journey to state and update global state
    const addJourney = () => {
        if (!selectedMode || parseFloat(distance) <= 0) {
            alert('Please select a mode and enter a valid distance.');
            return;
        }

        const mode = transportModes.find(m => m.name === selectedMode);
        const distanceKm = parseFloat(distance);
        const carbonEmission = distanceKm * mode.carbon;
        
        const newJourney = {
            mode: selectedMode,
            distance: distanceKm,
            carbon: carbonEmission,
            time: new Date().toLocaleTimeString(),
            date: new Date().toLocaleDateString()
        };
        
        setJourneys([...journeys, newJourney]);
        
        // Update Global User Data State
        setUserData(prev => {
            let pointsAwarded = 0;
            // Award a base of 10 points for green transport, proportional for others
            if (mode.carbon === 0) {
                 pointsAwarded = 10;
            } else {
                 pointsAwarded = 5;
            }

            return ({
                ...prev,
                ecoPoints: prev.ecoPoints + pointsAwarded,
                dailyCarbon: prev.dailyCarbon + carbonEmission
            });
        });
        
        setDistance('');
        // Keep selectedMode active for quick re-logging
    };

    const totalCarbon = journeys.reduce((total, journey) => total + journey.carbon, 0);

    return (
        <div className="transport-tracker">
            <div className="tracker-header">
                <h2>🚌 Transport Carbon Tracker</h2>
                <p>Track your daily commute and reduce emissions</p>
            </div>

            <div className="transport-selection">
                <h3>Select Transport Mode</h3>
                <div className="transport-grid">
                    {transportModes.map((mode, index) => {
                        const Icon = mode.icon;
                        return (
                            <div
                                key={index}
                                className={`transport-option ${selectedMode === mode.name ? 'selected' : ''}`}
                                onClick={() => setSelectedMode(mode.name)}
                                style={{
                                    borderColor: selectedMode === mode.name ? mode.color : '#e0e0e0'
                                }}
                            >
                                <Icon className="transport-icon" style={{color: mode.color}} />
                                <span className="transport-name">{mode.name}</span>
                                <span className="carbon-info">
                                    {mode.carbon === 0 ? '🌱 Zero' : `${mode.carbon} kg/km`}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="distance-input">
                <h3>Enter Distance</h3>
                <div className="input-wrapper">
                    <input
                        type="number"
                        step="0.1"
                        placeholder="Distance in km"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        className="distance-field"
                        min="0"
                    />
                    <button onClick={() => setShowMap(!showMap)} className="map-btn">
                        <FaMapMarkerAlt /> Use Map
                    </button>
                </div>
                
                <button onClick={addJourney} className="add-journey-btn">
                    Add Journey
                </button>
            </div>

            {showMap && (
                <div className="map-placeholder">
                    <p>📍 Map integration placeholder: Use the distance input above!</p>
                    <p>This feature will automatically calculate distance using geolocation.</p>
                </div>
            )}

            <div className="journey-summary">
                <h3>Transport Footprint Summary</h3>
                <div className="summary-cards">
                    <div className="summary-card">
                        <h4>Journeys Logged</h4>
                        <p className="summary-value">{journeys.length}</p>
                    </div>
                    <div className="summary-card">
                        <h4>Total Distance</h4>
                        <p className="summary-value">
                            {journeys.reduce((total, j) => total + j.distance, 0).toFixed(1)} km
                        </p>
                    </div>
                    <div className="summary-card carbon-card">
                        <h4>Total Carbon</h4>
                        <p className="summary-value">{totalCarbon.toFixed(2)} kg CO₂</p>
                    </div>
                </div>
            </div>

            <div className="journey-history">
                <h3>Today's Travel Log</h3>
                {journeys.length === 0 ? (
                    <p className="no-journeys">No journeys recorded today</p>
                ) : (
                    <div className="journey-list">
                        {journeys.slice().reverse().map((journey, index) => { // Show newest first
                            const mode = transportModes.find(m => m.name === journey.mode);
                            const Icon = mode.icon;
                            return (
                                <div key={index} className="journey-item">
                                    <Icon className="journey-icon" style={{color: mode.color}} />
                                    <div className="journey-details">
                                        <span className="journey-mode">{journey.mode}</span>
                                        <span className="journey-time">{journey.time}</span>
                                    </div>
                                    <span className="journey-distance">{journey.distance} km</span>
                                    <span className="journey-carbon">
                                        {journey.carbon === 0 ? '🌱 Zero' : `${journey.carbon.toFixed(2)} kg CO₂`}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <div className="transport-tips">
                <h3>🌍 Eco-Friendly Transport Tips</h3>
                <div className="tips-grid">
                    <div className="tip-card">
                        <span className="tip-emoji">🚶</span>
                        <p>Walk for distances under 1km - Zero emissions & great exercise!</p>
                    </div>
                    <div className="tip-card">
                        <span className="tip-emoji">🚲</span>
                        <p>Use bicycle for 2-5km trips - Faster than walking, zero carbon!</p>
                    </div>
                    <div className="tip-card">
                        <span className="tip-emoji">🚌</span>
                        <p>Choose public transport - 75% less carbon than driving alone</p>
                    </div>
                    <div className="tip-card">
                        <span className="tip-emoji">🚗</span>
                        <p>Carpool when possible - Share rides to reduce emissions</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransportTracker;