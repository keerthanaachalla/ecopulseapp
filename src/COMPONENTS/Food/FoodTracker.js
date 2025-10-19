// src/COMPONENTS/Food/FoodTracker.js
import React, { useState } from 'react';
import { FaSearch, FaCamera } from 'react-icons/fa';

// Component must accept 'setUserData' as a prop
const FoodTracker = ({ setUserData }) => {
  const [foodInput, setFoodInput] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  // Example: Simplified function to calculate carbon and update state
  const logFood = (e) => {
    e.preventDefault();
    
    // 1. Calculate mock carbon emission based on a simple rule (Hackathon logic)
    // Assume Rice is 0.2 kg CO2 per unit, Meat is 1.5 kg CO2 per unit
    const baseCarbon = foodInput.toLowerCase().includes('meat') ? 1.5 : 0.2;
    const addedCarbon = baseCarbon * quantity;

    // 2. Calculate Eco Points to award (e.g., 20 points for logging a meal)
    const pointsAwarded = 20;

    // 3. Update the global state via the prop function
    setUserData(prevData => ({
      ...prevData,
      dailyCarbon: prevData.dailyCarbon + addedCarbon,
      ecoPoints: prevData.ecoPoints + pointsAwarded
    }));

    // Reset form fields
    setFoodInput('');
    setQuantity(1);
    
    alert(`Logged ${foodInput}. Added ${addedCarbon.toFixed(2)} kg CO₂ and ${pointsAwarded} points.`);
  };

  return (
    <div className="food-tracker">
      <h2>Log Your Food Intake 🍚</h2>
      <form onSubmit={logFood}>
        <label>Food Item (e.g., Rice, Chicken):</label>
        <input 
          type="text" 
          value={foodInput} 
          onChange={(e) => setFoodInput(e.target.value)} 
          placeholder="Search food item"
          required
        />
        
        <label>Quantity (Units):</label>
        <input 
          type="number" 
          value={quantity} 
          onChange={(e) => setQuantity(Number(e.target.value))} 
          min="1"
          required
        />

        <button type="submit">Log Meal & Track Carbon</button>
      </form>
      
      <p style={{marginTop: '20px'}}>**Next Feature:** Photo-logging for instant recognition!</p>
    </div>
  );
};

export default FoodTracker;