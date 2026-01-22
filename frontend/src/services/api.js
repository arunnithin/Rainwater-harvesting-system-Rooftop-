const API_URL = "http://localhost:5000/api"; // Your backend URL

export async function calculateRainwater(data) {
  try {
    const res = await fetch(`${API_URL}/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return {
      annualWater: "N/A",
      suggestedTank: "N/A",
      efficiency: "N/A",
      recommendations: ["Cannot connect to backend"]
    };
  }
}
