'use client';
import { useState } from "react";
export default function Home() {
  const [disease, setDisease] = useState("");
  const [population_data, setPopulationData] = useState("");
  const [intervention_scenarios, setInterventionScenarios] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(0, 60%, 50%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ disease, population_data, intervention_scenarios }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Epidemiological Model Builder</h1>
          <p className="text-gray-400 mb-8">Build and compare epidemiological models with intervention scenario analysis.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Disease / Pathogen</label>
              <input value={disease} onChange={e => setDisease(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-400" placeholder="e.g., COVID-19, Influenza, Tuberculosis, Malaria, Dengue" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Population Data</label>
              <textarea value={population_data} onChange={e => setPopulationData(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-400 resize-none" placeholder="Population size, age distribution, density, contact rates, initial R0 estimate..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Intervention Scenarios to Compare</label>
              <textarea value={intervention_scenarios} onChange={e => setInterventionScenarios(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-400 resize-none" placeholder="e.g., vaccination at 70% coverage, 50% social distancing, school closure, travel ban, combination..." />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Building Model..." : "Build Epidemiological Model"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}