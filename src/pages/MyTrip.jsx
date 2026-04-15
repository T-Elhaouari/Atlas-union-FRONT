import { useState } from 'react'

const MyTrip = () => {
  const [selectedDay, setSelectedDay] = useState(1)


  
  const tripData = {
    dates: {
      start: "June 08, 2030",
      end: "June 22, 2030"
    },
    travelers: 4,
    totalDays: 14,
    totalDistance: "342km",
    totalTravelDistance: "1,420 km",
    totalTravelTime: "18h 45m"
  }

  const itinerary = [
    {
      day: 1,
      date: "June 08",
      title: "Casablanca Arrival",
      type: "Arrival",
      typeColor: "bg-surface-container-high",
      activities: [
        { type: "hotel", name: "Four Seasons Casablanca", icon: "hotel" },
        { type: "restaurant", name: "Rick's Café", icon: "restaurant" }
      ],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG11S8nfRrkzvrXL24QKAVudWoQxXNX01gpXXsyvcr5sXsrgr1jah2T4yR8Ct2m3vLl3mKB-oK8JDlA6EwXlWH0Y_Si_FoLiKaWXOqn47f9LPUKVSieS6NzRB2qHAt9KKsBt9kubGCCXtabRg56sGERJpzKcV2HiGAr6VHqKNZQT1xe71SjrssHLD8Ommoh9Ozp8m31xQ4atZPBT-XwVgoktx36Y4tZ_3NC5zuEJr3JynG21HAAejKqAghDpM3hMe1tQfu9A2V7VvG",
      travel: { from: "Casablanca", to: "Rabat", distance: "86km", mode: "car" }
    },
    {
      day: 2,
      date: "June 09",
      title: "The Royal Match in Rabat",
      type: "Match Day",
      typeColor: "bg-tertiary-fixed text-on-tertiary-fixed",
      match: {
        team1: "Morocco",
        team2: "Spain",
        team1Code: "MAR",
        team2Code: "ESP",
        stadium: "Prince Moulay Abdellah Stadium",
        time: "20:00",
        gate: "C4",
        row: "12",
        shuttle: "Pre-booked shuttle from Hotel Souissi"
      }
    },
    {
      day: 3,
      date: "June 10",
      title: "Marrakesh Immersion",
      type: "Culture",
      typeColor: "bg-surface-container-high",
      description: "Spend the morning in the Jardin Majorelle before heading to Jemaa el-Fnaa for an artisanal dinner experience.",
      activities: ["Souk Tour", "Hammam Visit"],
      activitiesIcons: ["explore", "spa"]
    },
    {
      day: 4,
      date: "June 11",
      title: "Tangier Explorer",
      type: "Culture",
      typeColor: "bg-surface-container-high",
      description: "Discover the gateway between Africa and Europe. Explore the Mediterranean coast and the historic medina.",
      activities: ["Caves of Hercules", "Cap Spartel", "Medina Tour"],
      activitiesIcons: ["explore", "landscape", "tour"],
      travel: { from: "Rabat", to: "Tangier", distance: "250km", mode: "train" }
    },
    {
      day: 5,
      date: "June 12",
      title: "Match Day in Tangier",
      type: "Match Day",
      typeColor: "bg-tertiary-fixed text-on-tertiary-fixed",
      match: {
        team1: "Spain",
        team2: "Egypt",
        team1Code: "ESP",
        team2Code: "EGY",
        stadium: "Stade Ibn Batouta",
        time: "18:00",
        gate: "B2",
        row: "8",
        shuttle: "VIP Shuttle from Hotel El Minzah"
      }
    },
    {
      day: 6,
      date: "June 13",
      title: "Atlas Mountains Excursion",
      type: "Adventure",
      typeColor: "bg-surface-container-high",
      description: "A day trip to the breathtaking Atlas Mountains. Visit traditional Berber villages and enjoy panoramic views.",
      activities: ["Mountain Trek", "Berber Lunch", "Waterfall Visit"],
      activitiesIcons: ["hiking", "restaurant", "waterfall"]
    }
  ]

  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Trip Summary Header */}
      <header className="relative mb-20">
        <div className="absolute inset-0 bg-zellige-pattern -z-10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-sm mb-4 inline-block">
              Official Roadbook
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-black text-on-background tracking-tighter leading-none mb-6">
              From the Atlas <br/> to the Ocean.
            </h1>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">calendar_today</span>
                <span className="font-bold">{tripData.dates.start} — {tripData.dates.end}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">group</span>
                <span className="font-bold">Family ({tripData.travelers} People)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span className="font-bold">{tripData.totalDays} Full Days</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-surface-container-lowest border-b-2 border-primary/20 px-6 py-3 text-sm font-bold hover:bg-surface-container-low transition-colors rounded-lg">
                <span className="material-symbols-outlined text-lg">download</span>
                Download PDF
              </button>
              <button className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 text-sm font-bold shadow-lg hover:bg-primary-container transition-all rounded-lg">
                <span className="material-symbols-outlined text-lg">share</span>
                Share Trip
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Timeline */}
        <div className="lg:col-span-7 space-y-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-3xl font-bold">Your Journey</h2>
            <div className="text-stone-500 text-sm">{tripData.totalDistance} Total Travel</div>
          </div>

          {itinerary.map((day, idx) => (
            <div key={day.day}>
              {/* Day Card */}
              <section className="relative pl-12 pb-12 border-l-2 border-surface-container-highest">
                <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-primary ring-4 ring-surface"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-primary font-bold text-sm tracking-widest uppercase">
                      Day {String(day.day).padStart(2, '0')} — {day.date}
                    </p>
                    <h3 className="font-headline text-2xl font-bold">{day.title}</h3>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${day.typeColor}`}>
                    {day.type}
                  </span>
                </div>

                <div className="bg-surface-container-low p-6 rounded-lg space-y-6">
                  {day.activities && !day.match ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {day.activities.map((activity, i) => (
                          <div key={i} className="flex items-center gap-3">
                            {typeof activity === 'object' ? (
                              <>
                                <span className="material-symbols-outlined text-secondary">{activity.icon}</span>
                                <div>
                                  <p className="text-xs text-stone-500 uppercase">
                                    {activity.type === 'hotel' ? 'Residence' : 'Dinner'}
                                  </p>
                                  <p className="font-bold">{activity.name}</p>
                                </div>
                                {activity.type === 'hotel' && (
                                  <button className="ml-auto material-symbols-outlined text-sm text-stone-400 hover:text-primary">
                                    edit
                                  </button>
                                )}
                              </>
                            ) : null}
                          </div>
                        ))}
                      </div>
                      {day.image && (
                        <img 
                          className="w-full h-32 object-cover rounded shadow-inner"
                          src={day.image}
                          alt={day.title}
                        />
                      )}
                    </div>
                  ) : day.match ? (
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex-1">
                        <div className="bg-primary p-4 rounded-sm text-on-primary flex justify-between items-center mb-6">
                          <div className="text-center px-4 border-r border-white/20">
                            <p className="text-[10px] uppercase opacity-80">Kick-off</p>
                            <p className="font-black text-xl leading-none">{day.match.time}</p>
                          </div>
                          <div className="flex-1 flex justify-around items-center px-4">
                            <div className="text-center">
                              <p className="font-bold">{day.match.team1}</p>
                              <p className="text-xs opacity-80">{day.match.team1Code}</p>
                            </div>
                            <span className="font-headline font-black text-2xl">VS</span>
                            <div className="text-center">
                              <p className="font-bold">{day.match.team2}</p>
                              <p className="text-xs opacity-80">{day.match.team2Code}</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-secondary">stadium</span>
                            <p className="text-sm">{day.match.stadium}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-secondary">local_taxi</span>
                            <p className="text-sm">{day.match.shuttle}</p>
                          </div>
                        </div>
                      </div>
                      <div className="w-full md:w-48">
                        <p className="text-[10px] text-stone-500 uppercase font-bold mb-2">Gate Information</p>
                        <div className="border-2 border-dashed border-outline-variant p-4 text-center rounded">
                          <p className="text-xs text-stone-500">Gate / Row</p>
                          <p className="text-2xl font-black text-on-surface">{day.match.gate} / {day.match.row}</p>
                        </div>
                        <button className="w-full mt-4 text-xs font-bold text-primary flex items-center justify-center gap-1 hover:gap-2 transition-all">
                          View Digital Ticket 
                          <span className="material-symbols-outlined text-xs">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-stone-600 mb-4 italic">"{day.description}"</p>
                      <div className="grid grid-cols-2 gap-4">
                        {day.activities && day.activities.map((activity, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded hover:bg-surface-container transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-tertiary">
                              {day.activitiesIcons?.[i] || 'explore'}
                            </span>
                            <span className="text-xs font-bold">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Travel Transition (between days) */}
              {day.travel && idx < itinerary.length - 1 && (
                <div className="flex items-center gap-4 py-4 pl-12">
                  <span className="material-symbols-outlined text-stone-400">
                    {day.travel.mode === 'car' ? 'directions_car' : 'train'}
                  </span>
                  <div className="h-px flex-1 bg-surface-container-highest"></div>
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-tighter">
                    {day.travel.mode === 'car' ? 'Drive' : 'Train'} to {day.travel.to} — {day.travel.distance}
                  </span>
                  <div className="h-px flex-1 bg-surface-container-highest"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right: Interactive Map & Controls */}
        <div className="lg:col-span-5 space-y-8">
          {/* Map UI */}
          <div className="bg-surface-container-low rounded-lg overflow-hidden shadow-sm relative">
            <div className="p-6 border-b border-surface-variant flex justify-between items-center">
              <h3 className="font-headline font-bold">The Great Moroccan Route</h3>
              <div className="flex gap-2">
                <button className="bg-surface-container-lowest p-2 rounded-full shadow-sm hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined text-sm">zoom_in</span>
                </button>
                <button className="bg-surface-container-lowest p-2 rounded-full shadow-sm hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined text-sm">my_location</span>
                </button>
              </div>
            </div>
            <div className="h-96 w-full relative bg-stone-200">
              <img 
                className="w-full h-full object-cover grayscale opacity-20"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe9twtJH0n34Cn69y4MqBIowpZ5ayZC8qqv75Mx_rbBxnptY2jZRsWVAp4vwg-1JtLEgaFdKVAHLNlY_D7PdcwVCpS3gca0xQRHNSZVODqvGjhmjhuUbu_uX4U87kTxv030r2miQHvNYPEUhFeIyZlUIHp38pdeyPL5x0kLalU2zRSzTGcUuBb3vzONE8g4yPaeTYy96hzfyNMxl1zNJulPqiUNJksxvM1xvqyP-CpscjXMKH0drbGApBkj8ObMZp73SUH99kBuI47"
                alt="Morocco map"
              />
              <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/3">
                  <div className="w-4 h-4 bg-primary rounded-full animate-pulse ring-8 ring-primary/20"></div>
                  <div className="absolute top-6 left-2 bg-surface-container-lowest px-2 py-1 text-[10px] font-black shadow shadow-primary/20 uppercase tracking-tighter rounded">
                    Casablanca
                  </div>
                </div>
                <div className="absolute top-[45%] left-[42%]">
                  <div className="w-3 h-3 bg-secondary rounded-full animate-pulse ring-4 ring-secondary/20"></div>
                  <div className="absolute top-5 -left-4 bg-surface-container-lowest px-2 py-1 text-[10px] font-bold shadow text-stone-500 uppercase tracking-tighter rounded">
                    Rabat
                  </div>
                </div>
                <div className="absolute top-1/2 left-2/3">
                  <div className="w-3 h-3 bg-tertiary rounded-full"></div>
                  <div className="absolute top-5 -left-4 bg-surface-container-lowest px-2 py-1 text-[10px] font-bold shadow text-stone-500 uppercase tracking-tighter rounded">
                    Marrakesh
                  </div>
                </div>
                <div className="absolute top-1/3 left-2/3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse ring-4 ring-primary/20"></div>
                  <div className="absolute top-5 left-2 bg-surface-container-lowest px-2 py-1 text-[10px] font-black shadow shadow-primary/20 uppercase tracking-tighter rounded">
                    Tangier
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest p-4 rounded text-center hover:shadow-md transition-shadow">
                  <p className="text-[10px] text-stone-500 uppercase mb-1">Total Distance</p>
                  <p className="text-xl font-black">{tripData.totalTravelDistance}</p>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded text-center hover:shadow-md transition-shadow">
                  <p className="text-[10px] text-stone-500 uppercase mb-1">Travel Time</p>
                  <p className="text-xl font-black">{tripData.totalTravelTime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-secondary-container/10 p-8 rounded-lg relative overflow-hidden group hover:bg-secondary-container/20 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/20 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="font-headline text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">lightbulb</span>
              Traveler's Insight
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-secondary flex items-center justify-center rounded-lg">
                  <span className="material-symbols-outlined text-on-secondary">train</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm">Al-Boraq High Speed</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Consider the high-speed rail between Casablanca and Tangier. It saves 3 hours of driving and offers premium panoramic views.
                  </p>
                  <button className="mt-2 text-xs font-bold text-secondary uppercase tracking-widest underline underline-offset-4 hover:text-primary transition-colors">
                    Change Transport
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-tertiary flex items-center justify-center rounded-lg">
                  <span className="material-symbols-outlined text-on-tertiary">payments</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm">The Artisan Market Card</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Your World Cup pass grants 15% discount at certified cooperatives in the Marrakesh Medina.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Modification Panel */}
          <div className="bg-surface-container p-6 rounded-lg border border-outline-variant/30 hover:border-primary/30 transition-colors">
            <h3 className="font-headline font-bold mb-4">Trip Customization</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded border-b border-primary/10 hover:bg-surface-container transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">bed</span>
                  <span className="text-sm font-medium">Hotel Tier</span>
                </div>
                <span className="text-xs font-bold text-primary">Luxury (5-Star)</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded hover:bg-surface-container transition-colors group cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">event_repeat</span>
                  <span className="text-sm font-medium">Add a day in Fez</span>
                </div>
                <button className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                  add_circle
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded hover:bg-surface-container transition-colors group cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">restaurant</span>
                  <span className="text-sm font-medium">Upgrade Meal Plan</span>
                </div>
                <button className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                  arrow_forward
                </button>
              </div>
              <button className="w-full py-3 bg-on-surface text-surface text-sm font-bold mt-4 hover:bg-stone-800 transition-colors rounded-lg">
                Recalculate Logistics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


export default MyTrip