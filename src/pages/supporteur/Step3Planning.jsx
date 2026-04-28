
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Step3Planning = () => {

  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState("COMFORT");
  const [loading, setLoading] = useState(true);

  // 🔥 CHECK STEP2 BEFORE ENTERING STEP3 (SECURITY FLOW)
  useEffect(() => {
    const checkFlow = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:8080/api/planning/status",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        // 🔥 BLOCK IF STEP2 NOT DONE
        if (!res.data.step2) {
          alert("You must complete Step 2 first");
          navigate("/step2");
          return;
        }

        setLoading(false);

      } catch (err) {
        console.log(err);
        navigate("/step1");
      }
    };

    checkFlow();
  }, [navigate]);

  const handleSubmit = async () => {
  try {
    const token = sessionStorage.getItem("token");

    // Save step 3 (unchanged)
    await axios.post(
      "http://localhost:8080/api/planning/step3",
      { travelLevel: selectedLevel },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // ✅ NEW: Ask backend to call n8n and get the trip
    const tripRes = await axios.post(
      "http://localhost:8080/api/planning/generate",
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // ✅ Store result for MyTrip page
    sessionStorage.setItem("generatedTrip", JSON.stringify(tripRes.data));
    sessionStorage.setItem("onboardingCompleted", "true");
    sessionStorage.setItem("step", "completed");

    navigate("/my-trip");

  } catch (err) {
    console.log(err);
    alert(err.response?.data || "Error generating trip");
  }
};

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed">

      {/* HEADER (UNCHANGED DESIGN) */}
      <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl shadow-xl shadow-on-surface/5 flex justify-between items-center px-6 h-16">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary font-headline tracking-tight">
            The Atlas Horizon
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <span className="text-on-surface-variant font-medium cursor-pointer">
            Tournament
          </span>
          <span className="text-primary font-bold cursor-pointer">
            Travel Planner
          </span>
          <span className="text-on-surface-variant font-medium cursor-pointer">
            Host Cities
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer">
            language
          </span>
          <span className="material-symbols-outlined text-primary cursor-pointer">
            account_circle
          </span>
        </div>
      </header>

      {/* MAIN */}
      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto min-h-screen zellige-pattern">

        {/* STEPS (UNCHANGED DESIGN) */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-8">

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-lg">
                1
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                Destination
              </span>
            </div>

            <div className="flex-1 h-[2px] bg-outline-variant mx-4 mb-6"></div>

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-lg">
                2
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                Activités
              </span>
            </div>

            <div className="flex-1 h-[2px] bg-primary-container mx-4 mb-6"></div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-xl ring-4 ring-primary-fixed">
                3
              </div>
              <span className="text-[10px] font-bold text-primary uppercase">
                Profil Financier
              </span>
            </div>

          </div>

          <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface text-center mb-4">
            Choisissez votre expérience
          </h1>

          <p className="text-on-surface-variant text-center text-lg max-w-xl mx-auto">
            Définissez le niveau de confort pour votre voyage Coupe du Monde 2030.
          </p>
        </div>

        {/* CARDS (UNCHANGED DESIGN) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

          <div
            onClick={() => setSelectedLevel("ECONOMIC")}
            className={`rounded-xl p-8 flex flex-col cursor-pointer transition ${
              selectedLevel === "ECONOMIC"
                ? "bg-primary text-on-primary scale-105 shadow-2xl"
                : "bg-surface-container-low"
            }`}
          >
            <span className="text-xs font-bold mb-4">ESSENTIEL</span>
            <h3 className="text-2xl font-bold mb-2">Economic</h3>
            <span className="text-3xl font-bold mb-6">€€</span>
          </div>

          <div
            onClick={() => setSelectedLevel("COMFORT")}
            className={`rounded-xl p-8 flex flex-col cursor-pointer transition ${
              selectedLevel === "COMFORT"
                ? "bg-primary text-on-primary scale-105 shadow-2xl"
                : "bg-surface-container-low"
            }`}
          >
            <span className="text-xs font-bold mb-4">RECOMMANDÉ</span>
            <h3 className="text-2xl font-bold mb-2">Comfort</h3>
            <span className="text-3xl font-bold mb-6">€€€</span>
          </div>

          <div
            onClick={() => setSelectedLevel("PREMIUM")}
            className={`rounded-xl p-8 flex flex-col cursor-pointer transition ${
              selectedLevel === "PREMIUM"
                ? "bg-primary text-on-primary scale-105 shadow-2xl"
                : "bg-surface-container-low"
            }`}
          >
            <span className="text-xs font-bold mb-4">PRESTIGE</span>
            <h3 className="text-2xl font-bold mb-2">Premium</h3>
            <span className="text-3xl font-bold mb-6">€€€€</span>
          </div>

        </div>

        {/* BUTTONS (UNCHANGED DESIGN) */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">

          <button
            onClick={() => navigate("/step2")}
            className="w-full md:w-auto px-8 py-4 bg-surface-container-highest font-bold rounded-md flex items-center gap-2"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Précédent
          </button>

          <button
            onClick={handleSubmit}
            className="w-full md:w-80 px-8 py-4 bg-primary text-on-primary font-bold rounded-md flex items-center gap-2 shadow-xl scale-105"
          >
            Planifier mon voyage
            <span className="material-symbols-outlined">chevron_right</span>
          </button>

        </div>

      </main>

      {/* FLOAT BUTTON (UNCHANGED) */}
      <div className="fixed bottom-12 right-12 hidden md:block">
        <button className="w-16 h-16 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center">
          <span className="material-symbols-outlined text-3xl">chat</span>
        </button>
      </div>

    </div>
  );
};

export default Step3Planning;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Step3Planning = () => {

//   const navigate = useNavigate();
//   const [selectedLevel, setSelectedLevel] = useState("COMFORT");
//   const [loading, setLoading] = useState(true);

//   // 🔥 CHECK STEP2 BEFORE ENTERING STEP3 (SECURITY FLOW)
//   useEffect(() => {
//     const checkFlow = async () => {
//       try {
//         const token = sessionStorage.getItem("token");

//         const res = await axios.get(
//           "http://localhost:8080/api/planning/status",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`
//             }
//           }
//         );

//         // 🔥 BLOCK IF STEP2 NOT DONE
//         if (!res.data.step2) {
//           alert("You must complete Step 2 first");
//           navigate("/step2");
//           return;
//         }

//         setLoading(false);

//       } catch (err) {
//         console.log(err);
//         navigate("/step1");
//       }
//     };

//     checkFlow();
//   }, [navigate]);

//   const handleSubmit = async () => {

//     try {
//       const token = sessionStorage.getItem("token");

//       await axios.post(
//         "http://localhost:8080/api/planning/step3",
//         {
//           travelLevel: selectedLevel
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       // ✅ CLEAN FINAL STATE
//       sessionStorage.setItem("onboardingCompleted", "true");
//       sessionStorage.setItem("step", "completed");

//       navigate("/my-trip");

//     } catch (err) {
//       console.log(err);
//       alert(err.response?.data || "Error saving Step 3");
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed">

//       {/* HEADER (UNCHANGED DESIGN) */}
//       <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl shadow-xl shadow-on-surface/5 flex justify-between items-center px-6 h-16">
//         <div className="flex items-center gap-2">
//           <span className="text-xl font-bold text-primary font-headline tracking-tight">
//             The Atlas Horizon
//           </span>
//         </div>

//         <div className="hidden md:flex items-center space-x-8">
//           <span className="text-on-surface-variant font-medium cursor-pointer">
//             Tournament
//           </span>
//           <span className="text-primary font-bold cursor-pointer">
//             Travel Planner
//           </span>
//           <span className="text-on-surface-variant font-medium cursor-pointer">
//             Host Cities
//           </span>
//         </div>

//         <div className="flex items-center gap-4">
//           <span className="material-symbols-outlined text-primary cursor-pointer">
//             language
//           </span>
//           <span className="material-symbols-outlined text-primary cursor-pointer">
//             account_circle
//           </span>
//         </div>
//       </header>

//       {/* MAIN */}
//       <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto min-h-screen zellige-pattern">

//         {/* STEPS (UNCHANGED DESIGN) */}
//         <div className="max-w-3xl mx-auto mb-16">
//           <div className="flex items-center justify-between mb-8">

//             <div className="flex flex-col items-center">
//               <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-lg">
//                 1
//               </div>
//               <span className="text-[10px] font-bold text-on-surface-variant uppercase">
//                 Destination
//               </span>
//             </div>

//             <div className="flex-1 h-[2px] bg-outline-variant mx-4 mb-6"></div>

//             <div className="flex flex-col items-center">
//               <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-lg">
//                 2
//               </div>
//               <span className="text-[10px] font-bold text-on-surface-variant uppercase">
//                 Activités
//               </span>
//             </div>

//             <div className="flex-1 h-[2px] bg-primary-container mx-4 mb-6"></div>

//             <div className="flex flex-col items-center">
//               <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-xl ring-4 ring-primary-fixed">
//                 3
//               </div>
//               <span className="text-[10px] font-bold text-primary uppercase">
//                 Profil Financier
//               </span>
//             </div>

//           </div>

//           <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface text-center mb-4">
//             Choisissez votre expérience
//           </h1>

//           <p className="text-on-surface-variant text-center text-lg max-w-xl mx-auto">
//             Définissez le niveau de confort pour votre voyage Coupe du Monde 2030.
//           </p>
//         </div>

//         {/* CARDS (UNCHANGED DESIGN) */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

//           <div
//             onClick={() => setSelectedLevel("ECONOMIC")}
//             className={`rounded-xl p-8 flex flex-col cursor-pointer transition ${
//               selectedLevel === "ECONOMIC"
//                 ? "bg-primary text-on-primary scale-105 shadow-2xl"
//                 : "bg-surface-container-low"
//             }`}
//           >
//             <span className="text-xs font-bold mb-4">ESSENTIEL</span>
//             <h3 className="text-2xl font-bold mb-2">Economic</h3>
//             <span className="text-3xl font-bold mb-6">€€</span>
//           </div>

//           <div
//             onClick={() => setSelectedLevel("COMFORT")}
//             className={`rounded-xl p-8 flex flex-col cursor-pointer transition ${
//               selectedLevel === "COMFORT"
//                 ? "bg-primary text-on-primary scale-105 shadow-2xl"
//                 : "bg-surface-container-low"
//             }`}
//           >
//             <span className="text-xs font-bold mb-4">RECOMMANDÉ</span>
//             <h3 className="text-2xl font-bold mb-2">Comfort</h3>
//             <span className="text-3xl font-bold mb-6">€€€</span>
//           </div>

//           <div
//             onClick={() => setSelectedLevel("PREMIUM")}
//             className={`rounded-xl p-8 flex flex-col cursor-pointer transition ${
//               selectedLevel === "PREMIUM"
//                 ? "bg-primary text-on-primary scale-105 shadow-2xl"
//                 : "bg-surface-container-low"
//             }`}
//           >
//             <span className="text-xs font-bold mb-4">PRESTIGE</span>
//             <h3 className="text-2xl font-bold mb-2">Premium</h3>
//             <span className="text-3xl font-bold mb-6">€€€€</span>
//           </div>

//         </div>

//         {/* BUTTONS (UNCHANGED DESIGN) */}
//         <div className="flex flex-col md:flex-row items-center justify-center gap-6">

//           <button
//             onClick={() => navigate("/step2")}
//             className="w-full md:w-auto px-8 py-4 bg-surface-container-highest font-bold rounded-md flex items-center gap-2"
//           >
//             <span className="material-symbols-outlined">arrow_back</span>
//             Précédent
//           </button>

//           <button
//             onClick={handleSubmit}
//             className="w-full md:w-80 px-8 py-4 bg-primary text-on-primary font-bold rounded-md flex items-center gap-2 shadow-xl scale-105"
//           >
//             Planifier mon voyage
//             <span className="material-symbols-outlined">chevron_right</span>
//           </button>

//         </div>

//       </main>

//       {/* FLOAT BUTTON (UNCHANGED) */}
//       <div className="fixed bottom-12 right-12 hidden md:block">
//         <button className="w-16 h-16 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center">
//           <span className="material-symbols-outlined text-3xl">chat</span>
//         </button>
//       </div>

//     </div>
//   );
// };

// export default Step3Planning;