import { useState, useEffect } from 'react'
import axios from 'axios'

// Helper functions
const formatDateLong = (iso) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December']
  return `${months[parseInt(m, 10) - 1]} ${d}, ${y}`
}

const formatDateShort = (iso) => {
  if (!iso) return ''
  const [, m, d] = iso.split('-')
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December']
  return `${months[parseInt(m, 10) - 1]} ${d}`
}

const travelIcon = (mode) => {
  if (!mode) return 'directions_car'
  const m = mode.toLowerCase()
  if (m === 'train') return 'train'
  if (m === 'bus') return 'directions_bus'
  return 'directions_car'
}

const travelLabel = (mode) => {
  if (!mode) return 'Drive'
  const m = mode.toLowerCase()
  if (m === 'train') return 'Train'
  if (m === 'bus') return 'Bus'
  return 'Drive'
}

const activityTypeLabel = (type) => {
  if (!type) return ''
  const t = type.toLowerCase()
  if (t === 'hotel') return 'Residence'
  if (t === 'restaurant') return 'Dining'
  return 'Activity'
}

const MyTrip = () => {
  const [selectedDay, setSelectedDay] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tripData, setTripData] = useState(null)
  const [itinerary, setItinerary] = useState([])
  const [saving, setSaving] = useState(false)
  const [chatLoaded, setChatLoaded] = useState(false)

  useEffect(() => {
    loadOrGenerateTrip()
    
    // Load Jotform chat script
    const loadChatScript = () => {
      // Check if script already exists
      if (document.querySelector('script[src*="jotfor.ms/agent/embedjs"]')) {
        setChatLoaded(true)
        return
      }
      
      const script = document.createElement('script')
      script.src = 'https://cdn.jotfor.ms/agent/embedjs/019d8c1006237570ab38f1dd632da41e7d46/embed.js'
      script.async = true
      script.onload = () => {
        console.log('Jotform Agent chat loaded')
        setChatLoaded(true)
      }
      script.onerror = () => {
        console.error('Failed to load Jotform Agent chat')
      }
      document.body.appendChild(script)
      
      // Cleanup on component unmount
      return () => {
        if (script.parentNode) {
          script.parentNode.removeChild(script)
        }
      }
    }
    
    loadChatScript()
  }, [])

  const loadOrGenerateTrip = async () => {
    setLoading(true)
    setError(null)
    
    // Check if trip exists in sessionStorage
    const saved = sessionStorage.getItem('currentTrip')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setTripData(parsed.tripData)
        setItinerary(parsed.itinerary)
        setLoading(false)
        return
      } catch (e) {
        console.error('Failed to parse saved trip', e)
        sessionStorage.removeItem('currentTrip')
      }
    }
    
    // Generate new trip from backend
    try {
      const token = sessionStorage.getItem('token')
      if (!token) {
        throw new Error('You must be logged in to generate a trip')
      }
      
      const response = await axios.post(
        'http://localhost:8080/api/planning/generate',
        {},
        { 
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      )
      
      console.log('Backend response:', response.data)
      
      // Normalize response based on actual backend structure
      let normalizedTripData, normalizedItinerary
      
      if (response.data.tripData && response.data.itinerary) {
        // Case 1: Backend returns { tripData: {...}, itinerary: [...] }
        normalizedTripData = {
          dates: {
            start: response.data.tripData.dates?.start || '',
            end: response.data.tripData.dates?.end || ''
          },
          travelers: response.data.tripData.travelers || 1,
          totalDays: response.data.tripData.totalDays || 0,
          totalDistance: response.data.tripData.totalDistance || '0 km',
          totalTravelDistance: response.data.tripData.totalTravelDistance || '0 km',
          totalTravelTime: response.data.tripData.totalTravelTime || '0 hours'
        }
        normalizedItinerary = response.data.itinerary
      } else if (response.data.itinerary && !response.data.tripData) {
        // Case 2: Backend returns only itinerary
        normalizedTripData = {
          dates: { start: '', end: '' },
          travelers: 1,
          totalDays: response.data.itinerary.length,
          totalDistance: '0 km',
          totalTravelDistance: '0 km',
          totalTravelTime: '0 hours'
        }
        normalizedItinerary = response.data.itinerary
      } else {
        // Case 3: Unexpected format
        throw new Error('Invalid response format from backend')
      }
      
      // Format itinerary dates
      const formattedItinerary = (normalizedItinerary || []).map(day => ({
        ...day,
        date: day.date?.length > 7 ? formatDateShort(day.date) : day.date,
        typeColor: day.type === 'Match Day'
          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
          : 'bg-surface-container-high'
      }))
      
      setTripData(normalizedTripData)
      setItinerary(formattedItinerary)
      
      // Save to sessionStorage
      sessionStorage.setItem('currentTrip', JSON.stringify({
        tripData: normalizedTripData,
        itinerary: formattedItinerary
      }))
      
    } catch (err) {
      console.error('Failed to generate trip:', err)
      
      // Show detailed error message
      let errorMessage = 'Failed to generate your trip. '
      if (err.response?.data?.error) {
        errorMessage += err.response.data.error
      } else if (err.response?.data?.message) {
        errorMessage += err.response.data.message
      } else if (err.message) {
        errorMessage += err.message
      } else {
        errorMessage += 'Please try again later.'
      }
      
      setError(errorMessage)
      
      // NO FALLBACK DATA - Show error instead
      setTripData(null)
      setItinerary([])
      
    } finally {
      setLoading(false)
    }
  }

  const saveTripToHistory = async () => {
    setSaving(true)
    try {
      const token = sessionStorage.getItem('token')
      if (!token) {
        throw new Error('You must be logged in to save a trip')
      }
      
      const tripName = prompt('Name your trip:', 
        tripData?.dates?.start ? `${tripData.dates.start} - ${tripData.dates.end || 'Trip'}` : 'My Morocco Trip')
      
      if (!tripName) return
      
      const response = await axios.post(
        'http://localhost:8080/api/planning/save-generated',
        {
          tripName: tripName,
          tripData: { 
            tripData: tripData, 
            itinerary: itinerary 
          }
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      
      if (response.data.success) {
        alert('Trip saved successfully!')
      } else {
        throw new Error(response.data.message || 'Failed to save trip')
      }
      
    } catch (err) {
      console.error('Failed to save trip:', err)
      alert(`Failed to save trip: ${err.response?.data?.error || err.message}`)
    } finally {
      setSaving(false)
    }
  }

  const editHotel = (dayIndex, currentHotel) => {
    alert(`Hotel selection coming soon!\n\nCurrent hotel: ${currentHotel}\n\nYou will be able to choose from available hotels in this city.`)
  }

  const addDay = () => {
    alert('Add a day feature coming soon!\n\nYou will be able to insert a new day between existing days and customize activities.')
  }

  const regenerateTrip = async () => {
    sessionStorage.removeItem('currentTrip')
    await loadOrGenerateTrip()
  }

  if (loading) {
    return (
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-8 flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant">Generating your personalized itinerary...</p>
          <p className="text-sm text-stone-400 mt-2">This may take a few seconds</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-error-container text-on-error-container p-6 rounded-lg text-center">
          <span className="material-symbols-outlined text-4xl mb-2">error</span>
          <p className="font-bold mb-2">⚠️ {error}</p>
          <p className="text-sm mb-4">Common issues:</p>
          <ul className="text-sm text-left max-w-md mx-auto mb-6 list-disc list-inside">
            <li>Make sure backend is running on port 8080</li>
            <li>Check that you completed all 3 onboarding steps</li>
            <li>Verify your internet connection for n8n webhook</li>
            <li>Check backend logs for detailed errors</li>
          </ul>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={regenerateTrip}
              className="bg-primary text-on-primary px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
            <button 
              onClick={() => window.location.href = '/planning'}
              className="bg-surface-container-high px-6 py-2 rounded-lg"
            >
              Go to Planning
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!tripData || itinerary.length === 0) {
    return (
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center">
          <p className="text-on-surface-variant">No trip data available. Please complete the planning process.</p>
          <button 
            onClick={() => window.location.href = '/planning'}
            className="mt-4 bg-primary text-on-primary px-6 py-2 rounded-lg"
          >
            Start Planning
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-8">

      {/* Save Trip Button */}
      <div className="flex justify-end gap-3 mb-4">
        <button
          onClick={regenerateTrip}
          disabled={loading}
          className="flex items-center gap-2 bg-surface-container-lowest border border-primary/30 px-4 py-2 text-sm font-bold hover:bg-primary/10 transition-colors rounded-lg"
        >
          <span className="material-symbols-outlined text-lg">refresh</span>
          Regenerate
        </button>
        <button
          onClick={saveTripToHistory}
          disabled={saving}
          className="flex items-center gap-2 bg-surface-container-lowest border border-primary/30 px-4 py-2 text-sm font-bold hover:bg-primary/10 transition-colors rounded-lg"
        >
          <span className="material-symbols-outlined text-lg">bookmark_add</span>
          {saving ? 'Saving...' : 'Save to My Trips'}
        </button>
      </div>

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
                <span className="font-bold">{tripData?.dates?.start || '—'} {tripData?.dates?.end ? `— ${tripData.dates.end}` : ''}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">group</span>
                <span className="font-bold">{tripData?.travelers || 1} {tripData?.travelers === 1 ? 'Traveler' : 'Travelers'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span className="font-bold">{tripData?.totalDays || itinerary.length} Full Days</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-3">
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-surface-container-lowest border-b-2 border-primary/20 px-6 py-3 text-sm font-bold hover:bg-surface-container-low transition-colors rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">print</span>
                Print Itinerary
              </button>
              <button 
                onClick={() => navigator.share ? navigator.share({ title: 'My Morocco Trip', text: 'Check out my itinerary!' }) : alert('Share coming soon')}
                className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 text-sm font-bold shadow-lg hover:bg-primary-container transition-all rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">share</span>
                Share Trip
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* Left: Timeline */}
        <div className="lg:col-span-8 space-y-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-3xl font-bold">Your Journey</h2>
            <div className="text-stone-500 text-sm">{tripData?.totalDistance || '0 km'} Total Travel</div>
          </div>

          {/* Add Day Button */}
          <div className="flex justify-center mb-6">
            <button
              onClick={addDay}
              className="flex items-center gap-2 bg-surface-container-low hover:bg-primary/10 transition-colors px-4 py-2 rounded-full text-sm font-bold border border-dashed border-primary/50"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              Add a Day
            </button>
          </div>

          {itinerary.map((day, idx) => (
            <div key={day.day}>
              <section className="relative pl-12 pb-12 border-l-2 border-surface-container-highest">
                <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-primary ring-4 ring-surface"></div>

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-primary font-bold text-sm tracking-widest uppercase">
                      Day {String(day.day).padStart(2, '0')} — {day.date}
                    </p>
                    <h3 className="font-headline text-2xl font-bold">{day.title}</h3>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${day.typeColor || 'bg-surface-container-high'}`}>
                    {day.type || 'Day'}
                  </span>
                </div>

                <div className="bg-surface-container-low p-6 rounded-lg space-y-6">

                  {/* MATCH DAY */}
                  {day.match ? (
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex-1">
                        <div className="bg-primary p-4 rounded-sm text-on-primary flex justify-between items-center mb-6">
                          {day.match.time && (
                            <div className="text-center px-4 border-r border-white/20">
                              <p className="text-[10px] uppercase opacity-80">Kick-off</p>
                              <p className="font-black text-xl leading-none">{day.match.time}</p>
                            </div>
                          )}
                          <div className="flex-1 flex justify-around items-center px-4">
                            <div className="text-center">
                              <p className="font-bold">{day.match.homeTeam || '—'}</p>
                            </div>
                            <span className="font-headline font-black text-2xl">VS</span>
                            <div className="text-center">
                              <p className="font-bold">{day.match.awayTeam || '—'}</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          {day.match.stadium && (
                            <div className="flex items-center gap-3">
                              <span className="material-symbols-outlined text-secondary">stadium</span>
                              <p className="text-sm">{day.match.stadium}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      {(day.match.gate || day.match.row) && (
                        <div className="w-full md:w-48">
                          <p className="text-[10px] text-stone-500 uppercase font-bold mb-2">Gate Information</p>
                          <div className="border-2 border-dashed border-outline-variant p-4 text-center rounded">
                            <p className="text-xs text-stone-500">Gate / Row</p>
                            <p className="text-2xl font-black text-on-surface">
                              {day.match.gate || '—'} / {day.match.row || '—'}
                            </p>
                          </div>
                          <button 
                            onClick={() => alert('Digital ticket view coming soon')}
                            className="w-full mt-4 text-xs font-bold text-primary flex items-center justify-center gap-1 hover:gap-2 transition-all"
                          >
                            View Digital Ticket
                            <span className="material-symbols-outlined text-xs">arrow_forward</span>
                          </button>
                        </div>
                      )}
                    </div>

                  /* REGULAR DAY WITH OBJECT ACTIVITIES */
                  ) : day.activities && day.activities.length > 0 && typeof day.activities[0] === 'object' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {day.activities.map((activity, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-secondary">
                              {activity.icon || 'explore'}
                            </span>
                            <div>
                              <p className="text-xs text-stone-500 uppercase">
                                {activityTypeLabel(activity.type)}
                              </p>
                              <p className="font-bold">{activity.name}</p>
                            </div>
                            {activity.type === 'hotel' && (
                              <button 
                                onClick={() => editHotel(idx, activity.name)}
                                className="ml-auto material-symbols-outlined text-sm text-stone-400 hover:text-primary transition-colors"
                              >
                                edit
                              </button>
                            )}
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
                      {day.description && (
                        <p className="text-stone-600 italic md:col-span-2">"{day.description}"</p>
                      )}
                    </div>

                  /* REGULAR DAY WITH STRING ACTIVITIES */
                  ) : day.activities && day.activities.length > 0 && typeof day.activities[0] === 'string' ? (
                    <div className="space-y-2">
                      {day.activities.map((activity, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-secondary">check_circle</span>
                          <p>{activity}</p>
                        </div>
                      ))}
                    </div>

                  /* DESCRIPTION ONLY */
                  ) : day.description ? (
                    <p className="text-stone-600 italic">"{day.description}"</p>
                  ) : (
                    <p className="text-stone-400 italic">No activities planned for this day yet.</p>
                  )}

                </div>
              </section>

              {/* Travel Transition */}
              {day.travel && day.travel.to && day.travel.from && day.travel.to !== day.travel.from && idx < itinerary.length - 1 && (
                <div className="flex items-center gap-4 py-4 pl-12">
                  <span className="material-symbols-outlined text-stone-400">
                    {travelIcon(day.travel.mode)}
                  </span>
                  <div className="h-px flex-1 bg-surface-container-highest"></div>
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-tighter">
                    {travelLabel(day.travel.mode)} from {day.travel.from} to {day.travel.to}
                    {day.travel.distance ? ` — ${day.travel.distance}` : ''}
                  </span>
                  <div className="h-px flex-1 bg-surface-container-highest"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right: Map Placeholder and Chat Assistant */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Map Placeholder */}
          <div className="bg-surface-container-low rounded-lg overflow-hidden shadow-sm">
            <div className="p-6 border-b border-surface-variant">
              <h3 className="font-headline font-bold">Interactive Map</h3>
              <p className="text-xs text-stone-500 mt-1">Coming soon with real routes and distances</p>
            </div>
            <div className="h-64 w-full bg-stone-100 flex items-center justify-center">
              <div className="text-center">
                <span className="material-symbols-outlined text-4xl text-stone-300">map</span>
                <p className="text-xs text-stone-400 mt-2">Map integration in progress</p>
              </div>
            </div>
          </div>

          {/* Jotform Chat Assistant */}
          <div className="bg-surface-container-low rounded-lg overflow-hidden shadow-sm">
            <div className="p-6 border-b border-surface-variant">
              <h3 className="font-headline font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">smart_toy</span>
                Travel Assistant
              </h3>
              <p className="text-xs text-stone-500 mt-1">Ask me anything about your Morocco trip!</p>
            </div>
            <div className="w-full min-h-[450px] bg-white">
              {!chatLoaded && (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                    <p className="text-sm text-stone-400">Loading assistant...</p>
                  </div>
                </div>
              )}
              {/* Jotform Agent will automatically inject here */}
            </div>
          </div>

          {/* Trip Stats */}
          <div className="bg-secondary-container/10 p-6 rounded-lg">
            <h3 className="font-headline text-xl font-bold mb-4">Trip Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Total Distance</span>
                <span className="font-bold">{tripData?.totalTravelDistance || tripData?.totalDistance || '0 km'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Travel Time</span>
                <span className="font-bold">{tripData?.totalTravelTime || '0 hours'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Cities Visited</span>
                <span className="font-bold">{new Set(itinerary.map(i => i.travel?.to || i.title?.split(' ')[0])).size}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyTrip