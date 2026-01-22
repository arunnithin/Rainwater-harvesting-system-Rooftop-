import { useState } from "react";
import "../styling/Calculator.css";
import { calculateRainwater } from "../services/api.js";
import { indiaLocations } from "../data/indiaLocations";

export default function Calculator() {
  const [area, setArea] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [roofType, setRoofType] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    if (!area || !state || !district || !roofType) {
      alert("Please fill all fields");
      return;
    }

    const res = await calculateRainwater({ area, state, district, roofType });
    setResult(res);
  };

  return (
    <section className="calculator" id="calculator">
      <h2>Rooftop Rainwater Harvesting Calculator</h2>

      <div className="calculator-form">
        <input
          type="number"
          placeholder="Rooftop Area (sq.m)"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />

        <select
          value={state}
          onChange={(e) => {
            setState(e.target.value);
            setDistrict("");
          }}
        >
          <option value="">Select State</option>
          {Object.keys(indiaLocations).map((stateName) => (
            <option key={stateName} value={stateName}>
              {stateName}
            </option>
          ))}
        </select>

        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          disabled={!state}
        >
          <option value="">Select District</option>
          {state &&
            indiaLocations[state].map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
        </select>

        <select value={roofType} onChange={(e) => setRoofType(e.target.value)}>
          <option value="">Select Roof Type</option>
          <option value="Concrete">Concrete</option>
          <option value="Tile">Tile</option>
          <option value="Metal">Metal</option>
        </select>

        <button onClick={handleCalculate}>Assess Potential</button>
      </div>

      {result && (
        <div className="calculator-result">
          <h3>Assessment Result</h3>
          <p>
            <strong>Annual Water Harvestable:</strong> {result.annualWater} Litres
          </p>
          <p>
            <strong>Suggested Tank Size:</strong> {result.suggestedTank} Litres
          </p>
          <p>
            <strong>System Efficiency:</strong> {result.efficiency}
          </p>

          {result.recommendations && (
            <>
              <h4>Recommendations</h4>
              <ul>
                {result.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}
