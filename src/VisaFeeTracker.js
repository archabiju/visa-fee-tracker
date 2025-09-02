import React, { useState } from "react";
import './VisaFeeTracker.css'; // Import the CSS file

const VisaFeeTracker = () => {
  const [passengerId, setPassengerId] = useState("");
  const [name, setName] = useState("");
  const [filingDate, setFilingDate] = useState("");
  const [country, setCountry] = useState("");
  const [visaCost, setVisaCost] = useState(0);

  const countries = [
    { name: "Thailand", order: 1 },
    { name: "Dubai", order: 2 },
    { name: "USA", order: 3 },
    { name: "Japan", order: 4 },
    { name: "Russia", order: 5 },
  ];

  const calculateVisaCost = (countryOrder) => 3000 + 4 * countryOrder;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country) return alert("Please select a country.");
    const selectedCountry = countries.find((c) => c.name === country);
    setVisaCost(calculateVisaCost(selectedCountry.order));
  };

  return (
    <div className="tracker-container">
      <h2 className="tracker-title">Visa Fee Tracker</h2>
      <form onSubmit={handleSubmit} className="tracker-form">
        <input
          type="text"
          placeholder="Passenger ID"
          value={passengerId}
          onChange={(e) => setPassengerId(e.target.value)}
          required
          className="tracker-input"
        />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="tracker-input"
        />
        <input
          type="date"
          value={filingDate}
          onChange={(e) => setFilingDate(e.target.value)}
          required
          className="tracker-input"
        />
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          required
          className="tracker-input"
        >
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
        <button type="submit" className="tracker-button">Calculate Visa Cost</button>
      </form>
      {visaCost > 0 && (
        <div className="tracker-result">
          <h3>Visa Cost: ₹{visaCost}</h3>
        </div>
      )}
    </div>
  );
};

export default VisaFeeTracker;
