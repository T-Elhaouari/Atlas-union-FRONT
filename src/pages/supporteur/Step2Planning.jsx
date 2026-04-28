import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Step2Planning = () => {

  const navigate = useNavigate();

  const [cities, setCities] = useState([]);
  const [matches, setMatches] = useState([]);

  const [selectedCities, setSelectedCities] = useState([]);
  const [selectedMatches, setSelectedMatches] = useState([]);

  const [loading, setLoading] = useState(true);

  // 🔥 LOAD DATA + CHECK STEP1
  useEffect(() => {

    const fetchData = async () => {
      try {
        const token = sessionStorage.getItem("token");

        // STEP STATUS CHECK
        const statusRes = await axios.get(
          "http://localhost:8080/api/planning/status",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        if (!statusRes.data.step1) {
          navigate("/step1");
          return;
        }

        // CITIES
        const citiesRes = await axios.get(
          "http://localhost:8080/api/cities",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        // MATCHES
        const matchesRes = await axios.get(
          "http://localhost:8080/api/matches",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setCities(citiesRes.data || []);
        setMatches(matchesRes.data || []);

        setLoading(false);

      } catch (err) {
        console.log(err);
        navigate("/step1");
      }
    };

    fetchData();

  }, [navigate]);

  // toggle city
  const toggleCity = (id) => {
    setSelectedCities((prev) =>
      prev.includes(id)
        ? prev.filter((c) => c !== id)
        : [...prev, id]
    );
  };

  // toggle match
  const toggleMatch = (id) => {
    setSelectedMatches((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : [...prev, id]
    );
  };

  // submit
  const handleSubmit = async () => {

    if (selectedCities.length === 0 || selectedMatches.length === 0) {
      alert("Please select at least 1 city and 1 match");
      return;
    }

    try {
      const token = sessionStorage.getItem("token");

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

      navigate("/step3");

    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Error saving step 2");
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
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed min-h-screen zellige-pattern">

      <main className="py-16 px-6 max-w-7xl mx-auto">

        {/* HEADER (UNCHANGED DESIGN) */}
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

            {cities.map((city) => (
              <div
                key={city.id}
                onClick={() => toggleCity(city.id)}
                className={`rounded-xl p-4 cursor-pointer transition ${
                  selectedCities.includes(city.id)
                    ? "bg-primary text-white"
                    : "bg-surface-container-low"
                }`}
              >
                {/* ✅ FIX DTO FIELD */}
                {city.nom}
              </div>
            ))}
          </section>

          {/* MATCHES */}
          <section className="lg:col-span-8 space-y-6">

            <h2 className="text-xl font-bold">Browse Match Tickets</h2>

            {matches.map((match) => (
              <div
                key={match.id}
                onClick={() => toggleMatch(match.id)}
                className={`p-6 rounded-xl flex justify-between items-center cursor-pointer transition ${
                  selectedMatches.includes(match.id)
                    ? "bg-primary text-white scale-105"
                    : "bg-surface-container-low"
                }`}
              >
                <div>
                  {/* ✅ FIX DTO FIELDS */}
                  <p className="font-bold">
                    {match.homeTeam} vs {match.awayTeam}
                  </p>

                  <p className="text-sm opacity-80">
                    {match.villeNom || "Unknown city"}
                  </p>
                </div>

                <button className="bg-white text-primary px-4 py-2 rounded">
                  ${match.prixBillet || 0}
                </button>
              </div>
            ))}

          </section>
        </div>

        {/* BUTTONS (UNCHANGED DESIGN) */}
        <div className="flex justify-center gap-6 mt-20">

          <button
            onClick={() => navigate("/step1")}
            className="px-10 py-4 bg-surface-container-highest rounded-md flex items-center gap-2"
          >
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



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Step2Planning = () => {

//   const navigate = useNavigate();

//   const [cities, setCities] = useState([]);
//   const [matches, setMatches] = useState([]);

//   const [selectedCities, setSelectedCities] = useState([]);
//   const [selectedMatches, setSelectedMatches] = useState([]);

//   const [loading, setLoading] = useState(true);

//   // 🔥 LOAD DATA + CHECK STEP1
//   useEffect(() => {

//     const fetchData = async () => {
//       try {
//         const token = sessionStorage.getItem("token");

//         // STEP STATUS CHECK
//         const statusRes = await axios.get(
//           "http://localhost:8080/api/planning/status",
//           {
//             headers: { Authorization: `Bearer ${token}` }
//           }
//         );

//         if (!statusRes.data.step1) {
//           navigate("/step1");
//           return;
//         }

//         // CITIES
//         const citiesRes = await axios.get(
//           "http://localhost:8080/api/cities",
//           {
//             headers: { Authorization: `Bearer ${token}` }
//           }
//         );

//         // MATCHES
//         const matchesRes = await axios.get(
//           "http://localhost:8080/api/matches",
//           {
//             headers: { Authorization: `Bearer ${token}` }
//           }
//         );

//         setCities(citiesRes.data || []);
//         setMatches(matchesRes.data || []);

//         setLoading(false);

//       } catch (err) {
//         console.log(err);
//         navigate("/step1");
//       }
//     };

//     fetchData();

//   }, [navigate]);

//   // toggle city
//   const toggleCity = (id) => {
//     setSelectedCities((prev) =>
//       prev.includes(id)
//         ? prev.filter((c) => c !== id)
//         : [...prev, id]
//     );
//   };

//   // toggle match
//   const toggleMatch = (id) => {
//     setSelectedMatches((prev) =>
//       prev.includes(id)
//         ? prev.filter((m) => m !== id)
//         : [...prev, id]
//     );
//   };

//   // submit
//   const handleSubmit = async () => {

//     if (selectedCities.length === 0 || selectedMatches.length === 0) {
//       alert("Please select at least 1 city and 1 match");
//       return;
//     }

//     try {
//       const token = sessionStorage.getItem("token");

//       await axios.post(
//         "http://localhost:8080/api/planning/step2",
//         {
//           selectedCityIds: selectedCities,
//           selectedMatchIds: selectedMatches
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       navigate("/step3");

//     } catch (err) {
//       console.log(err);
//       alert(err.response?.data || "Error saving step 2");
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
//     <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed min-h-screen zellige-pattern">

//       <main className="py-16 px-6 max-w-7xl mx-auto">

//         {/* HEADER (UNCHANGED DESIGN) */}
//         <div className="max-w-3xl mx-auto mb-16">
//           <div className="flex items-center justify-between mb-8">

//             <div className="flex flex-col items-center">
//               <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2">
//                 1
//               </div>
//               <span className="text-[10px] font-bold text-on-surface-variant uppercase">
//                 Dates
//               </span>
//             </div>

//             <div className="flex-1 h-[2px] bg-primary mx-4 mb-6"></div>

//             <div className="flex flex-col items-center">
//               <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 ring-4 ring-primary-fixed">
//                 2
//               </div>
//               <span className="text-[10px] font-bold text-primary uppercase">
//                 Cities & Matches
//               </span>
//             </div>

//             <div className="flex-1 h-[2px] bg-outline-variant mx-4 mb-6"></div>

//             <div className="flex flex-col items-center">
//               <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold mb-2">
//                 3
//               </div>
//               <span className="text-[10px] font-bold text-on-surface-variant uppercase">
//                 Confirm
//               </span>
//             </div>

//           </div>

//           <h1 className="font-headline text-4xl font-extrabold text-center mb-4">
//             Build Your Journey
//           </h1>

//           <p className="text-center text-lg text-on-surface-variant">
//             Select cities and matches for your stay.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

//           {/* CITIES */}
//           <section className="lg:col-span-4 space-y-6">
//             <h2 className="text-xl font-bold">Select Host Cities</h2>

//             {cities.map((city) => (
//               <div
//                 key={city.id}
//                 onClick={() => toggleCity(city.id)}
//                 className={`rounded-xl p-4 cursor-pointer transition ${
//                   selectedCities.includes(city.id)
//                     ? "bg-primary text-white"
//                     : "bg-surface-container-low"
//                 }`}
//               >
//                 {/* ✅ FIX DTO FIELD */}
//                 {city.nom}
//               </div>
//             ))}
//           </section>

//           {/* MATCHES */}
//           <section className="lg:col-span-8 space-y-6">

//             <h2 className="text-xl font-bold">Browse Match Tickets</h2>

//             {matches.map((match) => (
//               <div
//                 key={match.id}
//                 onClick={() => toggleMatch(match.id)}
//                 className={`p-6 rounded-xl flex justify-between items-center cursor-pointer transition ${
//                   selectedMatches.includes(match.id)
//                     ? "bg-primary text-white scale-105"
//                     : "bg-surface-container-low"
//                 }`}
//               >
//                 <div>
//                   {/* ✅ FIX DTO FIELDS */}
//                   <p className="font-bold">
//                     {match.homeTeam} vs {match.awayTeam}
//                   </p>

//                   <p className="text-sm opacity-80">
//                     {match.villeNom || "Unknown city"}
//                   </p>
//                 </div>

//                 <button className="bg-white text-primary px-4 py-2 rounded">
//                   ${match.prixBillet || 0}
//                 </button>
//               </div>
//             ))}

//           </section>
//         </div>

//         {/* BUTTONS (UNCHANGED DESIGN) */}
//         <div className="flex justify-center gap-6 mt-20">

//           <button
//             onClick={() => navigate("/step1")}
//             className="px-10 py-4 bg-surface-container-highest rounded-md flex items-center gap-2"
//           >
//             <span className="material-symbols-outlined">arrow_back</span>
//             Back
//           </button>

//           <button
//             onClick={handleSubmit}
//             className="px-10 py-4 bg-primary text-white rounded-md flex items-center gap-2"
//           >
//             Next Step
//             <span className="material-symbols-outlined">chevron_right</span>
//           </button>

//         </div>

//       </main>
//     </div>
//   );
// };

// export default Step2Planning;