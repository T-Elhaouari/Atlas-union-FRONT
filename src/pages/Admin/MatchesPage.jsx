// MatchesPage.jsx
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import axios from 'axios'

const MatchesPage = () => {
  const { setErrorMessage, setSuccessMessage, API_URL } = useOutletContext()
  const [matches, setMatches] = useState([])
  const [stades, setStades] = useState([])
  const [villes, setVilles] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCity, setFilterCity] = useState('All Cities')
  const [filterMonth, setFilterMonth] = useState('June 2030')
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [matchForm, setMatchForm] = useState({ 
    homeTeam: '', awayTeam: '', date: '', heure: '', phase: 'Groupes', 
    prixBillet: '', placesDisponibles: '', stadeId: '' 
  })

  const getToken = () => sessionStorage.getItem('token')

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      await Promise.all([loadMatches(), loadStades(), loadVilles()])
    } catch (error) { 
      console.error('Erreur:', error)
    } finally { 
      setLoading(false) 
    }
  }

  const loadMatches = async () => {
    try {
      const token = getToken()
      const response = await axios.get(`${API_URL}/matches`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      setMatches(response.data)
    } catch (error) { 
      console.error('Erreur chargement matches:', error.response?.data || error)
    }
  }

  const loadStades = async () => {
    try {
      const token = getToken()
      const response = await axios.get(`${API_URL}/stades`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      setStades(response.data)
    } catch (error) { 
      console.error('Erreur chargement stades:', error.response?.data || error)
    }
  }

  const loadVilles = async () => {
    try {
      const token = getToken()
      const response = await axios.get(`${API_URL}/villes`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      setVilles(response.data)
    } catch (error) { 
      console.error('Erreur chargement villes:', error.response?.data || error)
    }
  }

  const handleSaveMatch = async (e) => {
    e.preventDefault()
    try {
      const matchDataToSend = {
        homeTeam: matchForm.homeTeam,
        awayTeam: matchForm.awayTeam,
        date: matchForm.date ? new Date(matchForm.date).toISOString() : null,
        heure: matchForm.heure,
        phase: matchForm.phase,
        prixBillet: parseFloat(matchForm.prixBillet) || 0,
        placesDisponibles: parseInt(matchForm.placesDisponibles) || 0,
        stadeId: parseInt(matchForm.stadeId)
      }
      
      const token = getToken()
      const config = { headers: { 'Authorization': `Bearer ${token}` } }
      
      if (editingItem) {
        await axios.put(`${API_URL}/matches/${editingItem.id}`, matchDataToSend, config)
        setSuccessMessage('✅ Match modifié avec succès')
      } else {
        await axios.post(`${API_URL}/matches`, matchDataToSend, config)
        setSuccessMessage('✅ Match ajouté avec succès')
      }
      setShowMatchModal(false)
      resetForms()
      loadMatches()
    } catch (error) { 
      console.error('Erreur:', error)
      setErrorMessage(error.response?.data?.message || 'Erreur lors de la sauvegarde')
    }
  }

  const handleDeleteMatch = async (id) => {
    if (window.confirm('⚠️ Supprimer ce match ?')) {
      try {
        const token = getToken()
        await axios.delete(`${API_URL}/matches/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        setSuccessMessage('✅ Match supprimé avec succès')
        loadMatches()
      } catch (error) { 
        setErrorMessage('❌ Erreur lors de la suppression')
      }
    }
  }

  const handleDesactiverMatch = async (id, homeTeam, awayTeam) => {
    if (window.confirm(`⚠️ Désactiver le match ${homeTeam} vs ${awayTeam} ?\n\nLe match sera marqué comme passé.`)) {
      try {
        const token = getToken()
        await axios.put(`${API_URL}/matches/${id}/desactiver`, {}, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        setSuccessMessage('✅ Match désactivé avec succès')
        loadMatches()
      } catch (error) { 
        setErrorMessage('❌ Erreur lors de la désactivation')
      }
    }
  }

  const resetForms = () => {
    setEditingItem(null)
    setMatchForm({ homeTeam: '', awayTeam: '', date: '', heure: '', phase: 'Groupes', prixBillet: '', placesDisponibles: '', stadeId: '' })
  }

  const openEditMatch = (match) => {
    setEditingItem(match)
    setMatchForm({ 
      ...match, 
      date: match.date?.split('T')[0] || '',
      stadeId: match.stadeId?.toString() || '',
      prixBillet: match.prixBillet?.toString() || '',
      placesDisponibles: match.placesDisponibles?.toString() || ''
    })
    setShowMatchModal(true)
  }

  const activeMatches = matches.filter(match => match.actif !== false)
  
  const filteredMatches = activeMatches.filter(match => {
    const matchesSearch = searchQuery === '' || 
      match.homeTeam?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.awayTeam?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.stadeNom?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCity = filterCity === 'All Cities' || match.villeNom === filterCity
    
    return matchesSearch && matchesCity
  })

  const getUniqueCities = () => {
    const cities = activeMatches.map(m => m.villeNom).filter(Boolean)
    return ['All Cities', ...new Set(cities)]
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
  }

  const formatTime = (time) => {
    if (!time) return '20:00'
    return time
  }

  const totalCapacity = stades.reduce((sum, s) => sum + (s.capacite || 0), 0)
  const totalStadiums = stades.length
  const totalCities = villes.length
  const totalMatches = activeMatches.length

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-on-surface-variant">Loading matches...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-primary/10 rounded-xl p-6">
          <p className="text-sm text-stone-500">Total Cities</p>
          <p className="text-3xl font-bold">{totalCities}</p>
        </div>
        <div className="bg-primary/10 rounded-xl p-6">
          <p className="text-sm text-stone-500">Total Stadiums</p>
          <p className="text-3xl font-bold">{totalStadiums}</p>
        </div>
        <div className="bg-primary/10 rounded-xl p-6">
          <p className="text-sm text-stone-500">Active Matches</p>
          <p className="text-3xl font-bold text-green-600">{totalMatches}</p>
        </div>
        <div className="bg-primary/10 rounded-xl p-6">
          <p className="text-sm text-stone-500">Total Capacity</p>
          <p className="text-3xl font-bold">{totalCapacity.toLocaleString()}</p>
        </div>
      </div>

      {/* Header */}
      <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="flex-1">
          <span className="text-tertiary font-bold tracking-[0.2em] text-xs uppercase mb-2 block">Management Hub</span>
          <h1 className="font-headline text-5xl font-extrabold text-on-surface leading-tight tracking-tighter">Match <span className="text-primary">Schedule</span></h1>
          <p className="text-on-surface-variant max-w-md mt-4">Oversee the heartbeat of the 2030 tournament.</p>
        </div>
        <div className="flex gap-4 p-2 bg-surface-container-high rounded-xl">
          <div className="px-4 py-2 bg-surface-container-lowest rounded-lg shadow-sm flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary">calendar_month</span>
            <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)} className="bg-transparent border-none text-xs font-semibold focus:ring-0 p-0 pr-8">
              <option>June 2030</option>
              <option>July 2030</option>
            </select>
          </div>
          <div className="px-4 py-2 bg-surface-container-lowest rounded-lg shadow-sm flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary">location_on</span>
            <select value={filterCity} onChange={(e) => setFilterCity(e.target.value)} className="bg-transparent border-none text-xs font-semibold focus:ring-0 p-0 pr-8">
              {getUniqueCities().map(city => (<option key={city}>{city}</option>))}
            </select>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">search</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search matches..." 
              className="bg-surface-container-low border-none rounded-full py-1.5 pl-10 pr-4 w-64 text-xs focus:ring-0"
            />
          </div>
        </div>
      </div>

      {/* Matches List */}
      <div className="space-y-4">
        {filteredMatches.map((match) => (
          <div key={match.id} className="bg-surface-container-high/50 backdrop-blur-sm rounded-xl p-6 transition-all hover:bg-surface-container-high">
            <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-6">
              <div className="col-span-1">
                <p className="text-sm font-bold">{formatDate(match.date)}</p>
                <p className="text-[10px] text-stone-500 uppercase tracking-widest">{formatTime(match.heure)} UTC</p>
              </div>
              <div className="col-span-1 md:col-span-2 flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-[10px] font-bold text-white">
                    {match.homeTeam?.substring(0, 3).toUpperCase()}
                  </div>
                  <span className="font-bold text-sm">{match.homeTeam}</span>
                </div>
                <span className="text-stone-300 font-bold">vs</span>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-[10px] font-bold text-white">
                    {match.awayTeam?.substring(0, 3).toUpperCase()}
                  </div>
                  <span className="font-bold text-sm">{match.awayTeam}</span>
                </div>
              </div>
              <div className="col-span-1">
                <p className="text-xs font-semibold text-on-surface-variant">{match.stadeNom}</p>
                <p className="text-[10px] text-stone-400">{match.villeNom}</p>
              </div>
              <div className="col-span-1 flex justify-end items-center gap-3">
                <span className="text-sm font-bold text-secondary">${match.prixBillet}.00</span>
                <button onClick={() => openEditMatch(match)} className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-stone-400">edit</span>
                </button>
                <button onClick={() => handleDesactiverMatch(match.id, match.homeTeam, match.awayTeam)} className="p-2 hover:bg-orange-100 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-orange-500">block</span>
                </button>
                <button onClick={() => handleDeleteMatch(match.id)} className="p-2 hover:bg-error-container/20 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-stone-400 hover:text-error">delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {filteredMatches.length === 0 && (
          <div className="text-center py-12 bg-surface-container-low rounded-xl">
            <span className="material-symbols-outlined text-5xl text-stone-400 mb-4">sports_soccer</span>
            <p className="text-on-surface-variant">No matches found</p>
          </div>
        )}
      </div>

      {/* FAB Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button onClick={() => { resetForms(); setShowMatchModal(true) }} className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-2xl">add</span>
        </button>
      </div>

      {/* Modal Match */}
      {showMatchModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl w-full max-w-md shadow-2xl border border-white/20 overflow-hidden">
            <div className="bg-gradient-to-r from-tertiary to-tertiary/80 p-6 flex justify-between items-center">
              <h3 className="text-xl font-bold font-headline text-white">{editingItem ? 'Edit' : 'Add'} Match</h3>
              <button onClick={() => { setShowMatchModal(false); resetForms() }} className="text-white/80 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSaveMatch} className="p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Home Team" required value={matchForm.homeTeam} onChange={(e) => setMatchForm({...matchForm, homeTeam: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3" />
                <input type="text" placeholder="Away Team" required value={matchForm.awayTeam} onChange={(e) => setMatchForm({...matchForm, awayTeam: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="date" required value={matchForm.date} onChange={(e) => setMatchForm({...matchForm, date: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3" />
                <input type="time" value={matchForm.heure} onChange={(e) => setMatchForm({...matchForm, heure: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3" />
              </div>
              <select required value={matchForm.stadeId} onChange={(e) => setMatchForm({...matchForm, stadeId: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3">
                <option value="">Select a stadium</option>
                {stades.map(stade => <option key={stade.id} value={stade.id}>{stade.nom} ({stade.villeNom})</option>)}
              </select>
              <select value={matchForm.phase} onChange={(e) => setMatchForm({...matchForm, phase: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3">
                <option>Groupes</option>
                <option>Huitièmes</option>
                <option>Quarts</option>
                <option>Demi-finale</option>
                <option>Finale</option>
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" step="0.01" placeholder="Ticket Price" required value={matchForm.prixBillet} onChange={(e) => setMatchForm({...matchForm, prixBillet: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3" />
                <input type="number" placeholder="Available Seats" required value={matchForm.placesDisponibles} onChange={(e) => setMatchForm({...matchForm, placesDisponibles: e.target.value})} className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3" />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => { setShowMatchModal(false); resetForms() }} className="flex-1 px-6 py-3 border-2 border-white/20 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-white/5 transition-all">Cancel</button>
                <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-tertiary to-tertiary/80 text-white font-bold text-sm rounded-xl shadow-lg transition-all">{editingItem ? 'Save' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default MatchesPage