import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Step2Planning = () => {

  const navigate = useNavigate();
  const [selectedCities, setSelectedCities] = useState([1, 3]);
  const [selectedMatches, setSelectedMatches] = useState([2]);

  const toggleCity = (id) => {
    setSelectedCities((prev) =>
      prev.includes(id)
        ? prev.filter((c) => c !== id)
        : [...prev, id]
    );
  };

  const toggleMatch = (id) => {
    setSelectedMatches((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:8080/api/planning/step2",
        {
          selectedCityIds: selectedCities,
          selectedMatchIds: selectedMatches
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // ✅ STEP 2 SAUVEGARDÉ
      console.log("Step 2 saved successfully!");

      // 🚀 REDIRECTION VERS STEP 3 (comme Step3 fait vers dashboard)
      navigate("/step3");

    } catch (err) {
      console.log(err);
      alert("Error saving step 2");
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed min-h-screen zellige-pattern">

      <main className="py-16 px-6 max-w-7xl mx-auto">

        {/* HEADER + STEPS */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-8">

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2">
                1
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                Dates
              </span>
            </div>

            <div className="flex-1 h-[2px] bg-primary mx-4 mb-6"></div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 ring-4 ring-primary-fixed">
                2
              </div>
              <span className="text-[10px] font-bold text-primary uppercase">
                Cities & Matches
              </span>
            </div>

            <div className="flex-1 h-[2px] bg-outline-variant mx-4 mb-6"></div>

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold mb-2">
                3
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                Confirm
              </span>
            </div>
          </div>

          <h1 className="font-headline text-4xl font-extrabold text-center mb-4">
            Build Your Journey
          </h1>

          <p className="text-center text-lg text-on-surface-variant">
            Select cities and matches for your stay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* CITIES */}
          <section className="lg:col-span-4 space-y-6">
            <h2 className="text-xl font-bold">Select Host Cities</h2>

            <div onClick={() => toggleCity(1)} className={`rounded-xl p-4 cursor-pointer ${selectedCities.includes(1) ? "bg-primary text-white" : "bg-surface-container-low"}`}>Casablanca</div>
            <div onClick={() => toggleCity(2)} className={`rounded-xl p-4 cursor-pointer ${selectedCities.includes(2) ? "bg-primary text-white" : "bg-surface-container-low"}`}>Rabat</div>
            <div onClick={() => toggleCity(3)} className={`rounded-xl p-4 cursor-pointer ${selectedCities.includes(3) ? "bg-primary text-white" : "bg-surface-container-low"}`}>Marrakech</div>
            <div onClick={() => toggleCity(4)} className={`rounded-xl p-4 cursor-pointer ${selectedCities.includes(4) ? "bg-primary text-white" : "bg-surface-container-low"}`}>Tangier</div>
          </section>

          {/* MATCHES */}
          <section className="lg:col-span-8 space-y-6">

            <h2 className="text-xl font-bold">Browse Match Tickets</h2>

            <div onClick={() => toggleMatch(1)} className="bg-surface-container-low p-6 rounded-xl flex justify-between items-center cursor-pointer">
              <div>
                <p className="font-bold">MAR vs BRA</p>
                <p className="text-sm text-on-surface-variant">Casablanca</p>
              </div>
              <button className="bg-primary text-white px-4 py-2 rounded">$120</button>
            </div>

            <div onClick={() => toggleMatch(2)} className="bg-primary text-white p-6 rounded-xl flex justify-between items-center scale-105 cursor-pointer">
              <div>
                <p className="font-bold">ESP vs ARG</p>
                <p className="text-sm opacity-80">Marrakech</p>
              </div>
              <button className="bg-white text-primary px-4 py-2 rounded">$185</button>
            </div>

            <div onClick={() => toggleMatch(3)} className="bg-surface-container-low p-6 rounded-xl flex justify-between items-center cursor-pointer">
              <div>
                <p className="font-bold">FRA vs JPN</p>
                <p className="text-sm text-on-surface-variant">Marrakech</p>
              </div>
              <button className="bg-primary text-white px-4 py-2 rounded">$95</button>
            </div>

          </section>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-center gap-6 mt-20">

          <button className="px-10 py-4 bg-surface-container-highest rounded-md flex items-center gap-2">
            <span className="material-symbols-outlined">arrow_back</span>
            Back
          </button>

          <button
            onClick={handleSubmit}
            className="px-10 py-4 bg-primary text-white rounded-md flex items-center gap-2"
          >
            Next Step
            <span className="material-symbols-outlined">chevron_right</span>
          </button>

        </div>

      </main>
    </div>
  );
};

export default Step2Planning;