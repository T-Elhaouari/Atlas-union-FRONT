import { useState, useEffect } from 'react'

const Matches = () => {
  const [selectedMatches, setSelectedMatches] = useState([])
  const [view, setView] = useState('list')
  const [showChat, setShowChat] = useState(false)
  const [filters, setFilters] = useState({
    city: 'All Cities',
    stadium: 'All Stadiums',
    date: 'June 2030'
  })

  // Charger le script Jotform après le montage du composant
  useEffect(() => {
    // Vérifier si le script existe déjà
    if (!document.querySelector('script[src*="jotfor.ms/agent/embedjs"]')) {
      const script = document.createElement('script')
      script.src = 'https://cdn.jotfor.ms/agent/embedjs/019d8c1006237570ab38f1dd632da41e7d46/embed.js'
      script.async = true
      document.body.appendChild(script)
    }

    return () => {
      // Optionnel : Nettoyer le script si nécessaire
      // const scriptElement = document.querySelector('script[src*="jotfor.ms/agent/embedjs"]')
      // if (scriptElement) {
      //   scriptElement.remove()
      // }
    }
  }, [])

  const toggleChat = () => {
    setShowChat(!showChat)
    // Si vous utilisez l'API Jotform, vous pouvez aussi appeler une méthode pour ouvrir/fermer le chat
    if (window.JotformAgent) {
      if (!showChat) {
        window.JotformAgent.open()
      } else {
        window.JotformAgent.close()
      }
    }
  }

  const matchesData = [
    {
      id: 1,
      team1: "Morocco",
      team2: "Portugal",
      group: "Group A • Match 01",
      date: "June 08",
      time: "20:00",
      stadium: "Grand Stade de Casablanca",
      city: "Casablanca",
      price: 145,
      availability: "Limited availability",
      status: "Opening Match",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7_LyLQVGBAa9iXaH3t9w5EkhluXgY8ySo1biOXt9GeNKZgL0viQDu2CFg1GPwh5lIVc_tRSH-2swvYiTloKUyjKkt44c4q9hLrrMWdZYog5yQn-0kbHvvLTJpviofbapkr1SPOYORyf85vI3u9JQDPmet-Qyc4Y_Nl2U4VoTzWDMHg5bTIz1FxlnViD1ce5J2nNRsbgShBzJqD8XLGChdWKD2Dqr3GfGy574n-LkSXCb79jHMuVmEnMH-hiLfU2OpJ_qIKUF-vH46",
      featured: true,
      description: "Experience the historic opening night at the Grand Stade de Casablanca. A night where heritage meets the future of football."
    },
    {
      id: 2,
      team1: "Spain",
      team2: "Egypt",
      group: "Group B • Match 14",
      date: "June 12",
      time: "18:00",
      stadium: "Stade Ibn Batouta",
      city: "Tangier",
      price: 85,
      availability: "Limited availability",
      status: "Confirmed"
    },
    {
      id: 3,
      team1: "Argentina",
      team2: "Japan",
      group: "Group D • Match 21",
      date: "June 15",
      time: "21:00",
      stadium: "Stade de Marrakech",
      city: "Marrakech",
      price: 95,
      availability: "Good availability",
      status: "Confirmed"
    },
    {
      id: 4,
      team1: "Brazil",
      team2: "France",
      group: "Group F • Match 32",
      date: "June 18",
      time: "21:00",
      stadium: "Stade Moulay Abdellah",
      city: "Rabat",
      price: 110,
      availability: "Selling Fast",
      status: "Confirmed"
    },
    {
      id: 5,
      team1: "Morocco",
      team2: "Canada",
      group: "Group A • Match 45",
      date: "June 22",
      time: "18:00",
      stadium: "Grand Stade d'Agadir",
      city: "Agadir",
      price: 75,
      availability: "Standard availability",
      status: "Confirmed"
    },
    {
      id: 6,
      team1: "England",
      team2: "Germany",
      group: "Group C • Match 18",
      date: "June 14",
      time: "16:00",
      stadium: "Stade de Tanger",
      city: "Tangier",
      price: 130,
      availability: "Limited availability",
      status: "Confirmed"
    },
    {
      id: 7,
      team1: "Italy",
      team2: "Netherlands",
      group: "Group E • Match 27",
      date: "June 16",
      time: "19:00",
      stadium: "Stade de Marrakech",
      city: "Marrakech",
      price: 100,
      availability: "Good availability",
      status: "Confirmed"
    },
    {
      id: 8,
      team1: "Portugal",
      team2: "Brazil",
      group: "Round of 16 • Match 49",
      date: "June 25",
      time: "21:00",
      stadium: "Grand Stade de Casablanca",
      city: "Casablanca",
      price: 180,
      availability: "Selling Fast",
      status: "Review"
    }
  ]

  const addToSelection = (match) => {
    if (!selectedMatches.find(m => m.id === match.id)) {
      setSelectedMatches([...selectedMatches, { ...match, quantity: 1 }])
    }
  }

  const removeFromSelection = (matchId) => {
    setSelectedMatches(selectedMatches.filter(m => m.id !== matchId))
  }

  const updateQuantity = (matchId, delta) => {
    setSelectedMatches(selectedMatches.map(m => {
      if (m.id === matchId) {
        const newQuantity = Math.max(1, m.quantity + delta)
        return { ...m, quantity: newQuantity }
      }
      return m
    }))
  }

  const totalPrice = selectedMatches.reduce((sum, m) => sum + (m.price * m.quantity), 0)
  const totalMatches = selectedMatches.reduce((sum, m) => sum + m.quantity, 0)

  return (
    <div className="pt-20 min-h-screen relative">
      {/* Main Content Area */}
      <main className="relative flex">
        {/* Left: Match Discovery Section */}
        <div className="flex-1 overflow-y-auto pb-40">
          {/* Hero Filter Header */}
          <header className="p-8 space-y-8">
            <div className="max-w-4xl">
              <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-2">Find Your Match</h1>
              <p className="text-on-surface-variant font-medium">Explore the journey across 6 host cities and 11 world-class stadiums.</p>
            </div>

            {/* Search & Filters */}
            <div className="bg-surface-container-low p-6 rounded-xl flex flex-wrap gap-4 items-end shadow-sm">
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 ml-1">City</label>
                <select 
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary outline-none py-2 px-1 font-semibold appearance-none"
                  value={filters.city}
                  onChange={(e) => setFilters({...filters, city: e.target.value})}
                >
                  <option>All Cities</option>
                  <option>Casablanca</option>
                  <option>Marrakesh</option>
                  <option>Rabat</option>
                  <option>Tangier</option>
                  <option>Agadir</option>
                  <option>Fez</option>
                </select>
              </div>
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 ml-1">Stadium</label>
                <select 
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary outline-none py-2 px-1 font-semibold appearance-none"
                  value={filters.stadium}
                  onChange={(e) => setFilters({...filters, stadium: e.target.value})}
                >
                  <option>All Stadiums</option>
                  <option>Grand Stade de Casablanca</option>
                  <option>Stade de Marrakech</option>
                  <option>Stade Ibn Batouta</option>
                  <option>Stade Moulay Abdellah</option>
                  <option>Grand Stade d'Agadir</option>
                </select>
              </div>
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 ml-1">Date Range</label>
                <div className="flex items-center gap-2 border-b-2 border-outline-variant py-2 px-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  <input 
                    className="bg-transparent border-none focus:ring-0 p-0 font-semibold w-full" 
                    placeholder="June 2030" 
                    type="text"
                    value={filters.date}
                    onChange={(e) => setFilters({...filters, date: e.target.value})}
                  />
                </div>
              </div>
              <button className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-md font-bold transition-all shadow-md flex items-center gap-2">
                <span className="material-symbols-outlined">search</span>
                Search
              </button>
            </div>

            {/* View Toggle */}
            <div className="flex justify-between items-center">
              <div className="flex bg-surface-container-high rounded-full p-1">
                <button 
                  onClick={() => setView('list')}
                  className={`px-6 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                    view === 'list' 
                      ? 'bg-surface-container-lowest text-primary shadow-sm' 
                      : 'text-on-surface-variant hover:bg-surface-container-highest'
                  }`}
                >
                  <span className="material-symbols-outlined">list</span>
                  List View
                </button>
                <button 
                  onClick={() => setView('map')}
                  className={`px-6 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                    view === 'map' 
                      ? 'bg-surface-container-lowest text-primary shadow-sm' 
                      : 'text-on-surface-variant hover:bg-surface-container-highest'
                  }`}
                >
                  <span className="material-symbols-outlined">map</span>
                  Map View
                </button>
              </div>
              <p className="text-sm font-semibold text-on-surface-variant">Showing {matchesData.length} matches found</p>
            </div>
          </header>

          {/* Match Grid (Bento Style) */}
          <section className="px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {matchesData.map((match, index) => (
              match.featured ? (
                // Featured Match Card
                <div key={match.id} className="relative group bg-surface-container-highest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 lg:col-span-2 flex flex-col md:flex-row h-[320px]">
                  <div className="absolute inset-0 zellige-pattern pointer-events-none"></div>
                  <div className="md:w-2/5 relative overflow-hidden">
                    <img 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      src={match.image}
                      alt={match.stadium}
                    />
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-4 py-1 font-bold text-xs rounded-full">{match.status}</div>
                  </div>
                  <div className="flex-1 p-8 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                        <span>{match.date}, 2030</span>
                        <span className="w-1 h-1 bg-primary rounded-full"></span>
                        <span>{match.city}</span>
                      </div>
                      <h3 className="font-headline text-3xl font-black mb-4">{match.team1} vs {match.team2}</h3>
                      <p className="text-on-surface-variant line-clamp-2 max-w-lg mb-4">{match.description}</p>
                      <div className="flex items-center gap-6 text-sm font-semibold">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-tertiary">stadium</span>
                          <span>{match.stadium}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-secondary">local_activity</span>
                          <span>From ${match.price}.00</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button 
                        onClick={() => addToSelection(match)}
                        className="bg-surface-container-lowest text-primary font-bold px-6 py-3 rounded-md hover:bg-primary hover:text-on-primary transition-all flex items-center gap-2 group/btn"
                      >
                        Select Tickets
                        <span className="material-symbols-outlined group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // Regular Match Card
                <div key={match.id} className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between hover:bg-surface-container transition-colors">
                  <div className="flex justify-between items-start mb-6">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-secondary uppercase tracking-tighter">{match.group}</p>
                      <h4 className="font-headline text-xl font-bold">{match.team1} vs {match.team2}</h4>
                    </div>
                    <div className="bg-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">{match.date}, {match.time}</div>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-lg">location_on</span>
                      <span>{match.city} • {match.stadium}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-lg">confirmation_number</span>
                      <span>{match.availability}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-outline-variant pt-4">
                    <span className="font-headline text-lg font-bold">${match.price}.00</span>
                    <button 
                      onClick={() => addToSelection(match)}
                      className="text-primary font-bold hover:underline transition-colors"
                    >
                      Add to Selection
                    </button>
                  </div>
                </div>
              )
            ))}
          </section>
        </div>

        {/* Right: Interactive Map */}
        <div className="hidden xl:block w-[400px] border-l border-surface-container bg-surface-container-low sticky top-20 h-[calc(100vh-80px)] overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgB5Vri15TdbZui9GxZ-pxnccwQTY57oJvlVSGsNCs9A_JWCGLMbIMGknTW3Tac-LkNMiB2-SnkkAf51-B5SoYRiuy0BInyC1g8NnFWNK_brn_lnw5jRttyAPXgUm7mwUzF9IMbt_p8zwfQnIKPdsiTeDF8fTGOjxJz2nBOFyV45M8ktKR6UL_bIPR9_86hj8fdsNCnjWN0hxS-nuEWLj7qsMjduQBW_FdS6cqv0VEueFJ4uafJotsLpvYoUR9bnq8hp_lWQs5lCkZ"
              alt="Morocco map"
            />
          </div>
          {/* Map UI Overlays */}
          <div className="absolute inset-0 flex flex-col pointer-events-none p-6">
            <div className="bg-white/90 backdrop-blur shadow-md p-4 rounded-xl pointer-events-auto">
              <h5 className="font-headline font-bold text-sm mb-2">Tournament Map</h5>
              <p className="text-xs text-on-surface-variant mb-4">Click stadium pins to view specific match schedules.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 bg-primary rounded-full"></span> Opening Venue
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 bg-secondary rounded-full"></span> Group Stages
                </div>
              </div>
            </div>
            {/* Custom Pins */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group">
              <div className="bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-125 transition-all">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>stadium</span>
              </div>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-white p-3 rounded-lg shadow-xl w-48 transition-all">
                <p className="font-bold text-sm">Casablanca</p>
                <p className="text-xs text-on-surface-variant">3 Matches Scheduled</p>
              </div>
            </div>
            <div className="absolute top-[40%] left-[30%] pointer-events-auto cursor-pointer group">
              <div className="bg-secondary text-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-125 transition-all">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>sports_soccer</span>
              </div>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-white p-3 rounded-lg shadow-xl w-40 transition-all">
                <p className="font-bold text-sm">Tangier</p>
                <p className="text-xs text-on-surface-variant">5 Matches Scheduled</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Selection Panel (Floating Bottom Bar) */}
      {selectedMatches.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-50">
          <div className="bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant shadow-2xl rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
            <div className="absolute inset-0 zellige-pattern pointer-events-none opacity-[0.02]"></div>
            <div className="flex items-center gap-6 relative z-10 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              <div className="flex items-center gap-3 border-r border-outline-variant pr-6">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_basket</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Selection</p>
                  <p className="text-lg font-black font-headline">{totalMatches} Matches</p>
                </div>
              </div>
              <div className="flex gap-4">
                {selectedMatches.map((match) => (
                  <div key={match.id} className="flex items-center gap-3 bg-surface-container rounded-lg p-2 min-w-[180px]">
                    <div className="w-10 h-10 rounded bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-black text-xs">
                      {match.team1.substring(0, 3).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold truncate">{match.team1} vs {match.team2}</p>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(match.id, -1)}
                          className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-xs shadow-sm hover:bg-stone-100 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold">{match.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(match.id, 1)}
                          className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-xs shadow-sm hover:bg-stone-100 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromSelection(match.id)}
                      className="material-symbols-outlined text-sm text-outline cursor-pointer hover:text-primary transition-colors"
                    >
                      close
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-8 relative z-10 w-full md:w-auto justify-between">
              <div className="text-right">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Total Price</p>
                <p className="text-3xl font-black font-headline text-primary">${totalPrice}.00</p>
              </div>
              <button className="bg-primary hover:bg-primary-container text-on-primary px-10 py-4 rounded-lg font-black text-sm tracking-widest uppercase shadow-lg shadow-primary/20 transition-all active:scale-95 whitespace-nowrap">
                Review Selection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chatbot Widget - Intégration Jotform */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <button 
          onClick={toggleChat}
          className="w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
        >
          <span className="material-symbols-outlined text-3xl group-hover:hidden">chat</span>
          <span className="material-symbols-outlined text-3xl hidden group-hover:block">smart_toy</span>
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-tertiary rounded-full border-2 border-surface text-[10px] font-bold text-on-tertiary flex items-center justify-center">1</span>
        </button>
      </div>

      {/* Conteneur pour le chat Jotform */}
      <div id="jotform-chat-container" className="hidden">
        {/* Le script Jotform va automatiquement injecter le chat ici */}
      </div>
    </div>
  )
}

export default Matches