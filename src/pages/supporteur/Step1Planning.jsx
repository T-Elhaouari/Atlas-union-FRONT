import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Step1Planning = () => {

  const navigate = useNavigate();

  const [arrivalDate, setArrivalDate] = useState("2030-06-08");
  const [returnDate, setReturnDate] = useState("2030-07-10");
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [travelType, setTravelType] = useState("COUPLE");

  const selectType = (type) => {
    setTravelType(type);
  };

  const handleSubmit = async () => {
    try {
      const token = sessionStorage.getItem("token");

      await axios.post(
        "http://localhost:8080/api/planning/step1",
        {
          arrivalDate,
          returnDate,
          numberOfPeople: Number(numberOfPeople),
          travelType
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      // 🔐 CHECK BACKEND STATUS
      const status = await axios.get(
        "http://localhost:8080/api/planning/status",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (status.data.step1) {
        navigate("/step2");
      } else {
        alert("Step 1 not completed");
      }

    } catch (error) {
      console.error(error);
      alert("Error Step 1");
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed min-h-screen zellige-pattern flex flex-col items-center justify-center py-12 px-6">

      <main className="w-full max-w-4xl mx-auto">

        {/* Progress Indicator (UNCHANGED) */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-8">

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-xl ring-4 ring-primary-fixed">
                1
              </div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                Planification
              </span>
            </div>

            <div className="flex-1 h-[2px] bg-primary-container mx-4 mb-6"></div>

            <div className="flex flex-col items-center opacity-40">
              <div className="w-10 h-10 rounded-full bg-outline-variant text-on-surface-variant flex items-center justify-center font-bold mb-2 shadow-lg">
                2
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                Activités
              </span>
            </div>

            <div className="flex-1 h-[2px] bg-outline-variant mx-4 mb-6"></div>

            <div className="flex flex-col items-center opacity-40">
              <div className="w-10 h-10 rounded-full bg-outline-variant text-on-surface-variant flex items-center justify-center font-bold mb-2 shadow-lg">
                3
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                Budget
              </span>
            </div>

          </div>

          <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface text-center mb-4 tracking-tight">
            Plan Your World Cup Journey
          </h1>

          <p className="text-on-surface-variant text-center text-lg max-w-xl mx-auto">
            Prepare for a journey through Morocco's cities.
          </p>
        </div>

        {/* FORM */}
        <div className="bg-primary text-on-primary rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden mb-12">

          <div className="relative z-10">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-wider">
                  Arrival Date
                </label>
                <input
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full bg-white/10 border-b-2 border-primary-container py-3 px-2 text-on-primary"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-wider">
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-white/10 border-b-2 border-primary-container py-3 px-2 text-on-primary"
                />
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="text-sm font-bold uppercase tracking-wider">
                  Number of People
                </label>
                <input
                  type="number"
                  min="1"
                  value={numberOfPeople}
                  onChange={(e) => setNumberOfPeople(e.target.value)}
                  className="w-full bg-white/10 border-b-2 border-primary-container py-3 px-2 text-on-primary"
                />
              </div>

            </div>

            <div className="space-y-6">

              <h2 className="text-xl font-bold">Travel Type</h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                <button onClick={() => selectType("SOLO")} className={`p-4 rounded ${travelType === "SOLO" ? "bg-white text-black" : "bg-white/10"}`}>SOLO</button>
                <button onClick={() => selectType("COUPLE")} className={`p-4 rounded ${travelType === "COUPLE" ? "bg-white text-black" : "bg-white/10"}`}>COUPLE</button>
                <button onClick={() => selectType("FAMILY")} className={`p-4 rounded ${travelType === "FAMILY" ? "bg-white text-black" : "bg-white/10"}`}>FAMILY</button>
                <button onClick={() => selectType("GROUP")} className={`p-4 rounded ${travelType === "GROUP" ? "bg-white text-black" : "bg-white/10"}`}>GROUP</button>

              </div>

            </div>

          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            className="w-full md:w-80 px-8 py-4 bg-primary text-on-primary font-bold rounded-md shadow-xl"
          >
            Next Step
          </button>
        </div>

      </main>
    </div>
  );
};

export default Step1Planning;

// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Step1Planning = () => {

//   const navigate = useNavigate();

//   const [arrivalDate, setArrivalDate] = useState("2030-06-08");
//   const [returnDate, setReturnDate] = useState("2030-07-10");
//   const [numberOfPeople, setNumberOfPeople] = useState(1);
//   const [travelType, setTravelType] = useState("COUPLE");

//   const selectType = (type) => {
//     setTravelType(type);
//   };

//   const handleSubmit = async () => {
//     try {
//       const token = sessionStorage.getItem("token");

//       await axios.post(
//         "http://localhost:8080/api/planning/step1",
//         {
//           arrivalDate,
//           returnDate,
//           numberOfPeople: Number(numberOfPeople),
//           travelType
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json"
//           }
//         }
//       );

//       // 🔐 CHECK BACKEND STATUS
//       const status = await axios.get(
//         "http://localhost:8080/api/planning/status",
//         {
//           headers: { Authorization: `Bearer ${token}` }
//         }
//       );

//       if (status.data.step1) {
//         navigate("/step2");
//       } else {
//         alert("Step 1 not completed");
//       }

//     } catch (error) {
//       console.error(error);
//       alert("Error Step 1");
//     }
//   };

//   return (
//     <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed min-h-screen zellige-pattern flex flex-col items-center justify-center py-12 px-6">

//       <main className="w-full max-w-4xl mx-auto">

//         {/* Progress Indicator (UNCHANGED) */}
//         <div className="max-w-3xl mx-auto mb-12">
//           <div className="flex items-center justify-between mb-8">

//             <div className="flex flex-col items-center">
//               <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-2 shadow-xl ring-4 ring-primary-fixed">
//                 1
//               </div>
//               <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
//                 Planification
//               </span>
//             </div>

//             <div className="flex-1 h-[2px] bg-primary-container mx-4 mb-6"></div>

//             <div className="flex flex-col items-center opacity-40">
//               <div className="w-10 h-10 rounded-full bg-outline-variant text-on-surface-variant flex items-center justify-center font-bold mb-2 shadow-lg">
//                 2
//               </div>
//               <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
//                 Activités
//               </span>
//             </div>

//             <div className="flex-1 h-[2px] bg-outline-variant mx-4 mb-6"></div>

//             <div className="flex flex-col items-center opacity-40">
//               <div className="w-10 h-10 rounded-full bg-outline-variant text-on-surface-variant flex items-center justify-center font-bold mb-2 shadow-lg">
//                 3
//               </div>
//               <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
//                 Budget
//               </span>
//             </div>

//           </div>

//           <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface text-center mb-4 tracking-tight">
//             Plan Your World Cup Journey
//           </h1>

//           <p className="text-on-surface-variant text-center text-lg max-w-xl mx-auto">
//             Prepare for a journey through Morocco's cities.
//           </p>
//         </div>

//         {/* FORM */}
//         <div className="bg-primary text-on-primary rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden mb-12">

//           <div className="relative z-10">

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

//               <div className="space-y-3">
//                 <label className="text-sm font-bold uppercase tracking-wider">
//                   Arrival Date
//                 </label>
//                 <input
//                   type="date"
//                   value={arrivalDate}
//                   onChange={(e) => setArrivalDate(e.target.value)}
//                   className="w-full bg-white/10 border-b-2 border-primary-container py-3 px-2 text-on-primary"
//                 />
//               </div>

//               <div className="space-y-3">
//                 <label className="text-sm font-bold uppercase tracking-wider">
//                   Return Date
//                 </label>
//                 <input
//                   type="date"
//                   value={returnDate}
//                   onChange={(e) => setReturnDate(e.target.value)}
//                   className="w-full bg-white/10 border-b-2 border-primary-container py-3 px-2 text-on-primary"
//                 />
//               </div>

//               <div className="md:col-span-2 space-y-3">
//                 <label className="text-sm font-bold uppercase tracking-wider">
//                   Number of People
//                 </label>
//                 <input
//                   type="number"
//                   min="1"
//                   value={numberOfPeople}
//                   onChange={(e) => setNumberOfPeople(e.target.value)}
//                   className="w-full bg-white/10 border-b-2 border-primary-container py-3 px-2 text-on-primary"
//                 />
//               </div>

//             </div>

//             <div className="space-y-6">

//               <h2 className="text-xl font-bold">Travel Type</h2>

//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

//                 <button onClick={() => selectType("SOLO")} className={`p-4 rounded ${travelType === "SOLO" ? "bg-white text-black" : "bg-white/10"}`}>SOLO</button>
//                 <button onClick={() => selectType("COUPLE")} className={`p-4 rounded ${travelType === "COUPLE" ? "bg-white text-black" : "bg-white/10"}`}>COUPLE</button>
//                 <button onClick={() => selectType("FAMILY")} className={`p-4 rounded ${travelType === "FAMILY" ? "bg-white text-black" : "bg-white/10"}`}>FAMILY</button>
//                 <button onClick={() => selectType("GROUP")} className={`p-4 rounded ${travelType === "GROUP" ? "bg-white text-black" : "bg-white/10"}`}>GROUP</button>

//               </div>

//             </div>

//           </div>
//         </div>

//         <div className="flex justify-center">
//           <button
//             onClick={handleSubmit}
//             className="w-full md:w-80 px-8 py-4 bg-primary text-on-primary font-bold rounded-md shadow-xl"
//           >
//             Next Step
//           </button>
//         </div>

//       </main>
//     </div>
//   );
// };

// export default Step1Planning;