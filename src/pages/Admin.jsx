import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const API_URL = 'http://localhost:8080/api/admin'

const Admin = () => {
  const navigate = useNavigate()
  
  // États pour les données
  const [villes, setVilles] = useState([])
  const [stades, setStades] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('matches')
  
  // États pour la recherche
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCity, setFilterCity] = useState('All Cities')
  const [filterMonth, setFilterMonth] = useState('June 2030')
  
  // États pour les modals
  const [showVilleModal, setShowVilleModal] = useState(false)
  const [showStadeModal, setShowStadeModal] = useState(false)
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  
  // États pour les formulaires
  const [villeForm, setVilleForm] = useState({ 
    nom: '', pays: 'Maroc', latitude: '', longitude: '', description: '', imageUrl: '' 
  })
  const [stadeForm, setStadeForm] = useState({ 
    nom: '', capacite: '', adresse: '', latitude: '', longitude: '', imageUrl: '', villeId: '' 
  })
  const [matchForm, setMatchForm] = useState({ 
    homeTeam: '', awayTeam: '', date: '', heure: '', phase: 'Groupes', 
    prixBillet: '', placesDisponibles: '', stadeId: '' 
  })
  
  const [uploading, setUploading] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  const token = localStorage.getItem('token')
  const axiosConfig = { 
    headers: { 
      'Authorization': `Bearer ${token}`, 
      'Content-Type': 'application/json' 
    } 
  }

  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      await Promise.all([loadVilles(), loadStades(), loadMatches()])
    } catch (error) { 
      console.error('Erreur:', error)
    } finally { 
      setLoading(false) 
    }
  }

  const loadVilles = async () => {
    try {
      const response = await axios.get(`${API_URL}/villes`, axiosConfig)
      setVilles(response.data)
    } catch (error) { 
      console.error('Erreur chargement villes:', error.response?.data || error)
    }
  }

  const loadStades = async () => {
    try {
      const response = await axios.get(`${API_URL}/stades`, axiosConfig)
      setStades(response.data)
    } catch (error) { 
      console.error('Erreur chargement stades:', error.response?.data || error)
    }
  }

  const loadMatches = async () => {
    try {
      const response = await axios.get(`${API_URL}/matches`, axiosConfig)
      setMatches(response.data)
    } catch (error) { 
      console.error('Erreur chargement matches:', error.response?.data || error)
    }
  }

  const handleImageUpload = async (file) => {
    if (!file) return null
    const formData = new FormData()
    formData.append('file', file)
    try {
      const response = await axios.post('http://localhost:8080/api/auth/upload', formData, {
        headers: { 
          'Content-Type': 'multipart/form-data', 
          'Authorization': `Bearer ${token}` 
        }
      })
      return response.data.url
    } catch (error) {
      console.error('Erreur upload:', error)
      return null
    }
  }

  // CRUD Villes
  const handleSaveVille = async (e) => {
    e.preventDefault()
    setUploading(true)
    try {
      let imageUrl = villeForm.imageUrl
      if (selectedImage) {
        imageUrl = await handleImageUpload(selectedImage)
        if (!imageUrl) throw new Error("Upload échoué")
      }
      const villeData = { 
        ...villeForm, 
        imageUrl,
        latitude: parseFloat(villeForm.latitude) || 0,
        longitude: parseFloat(villeForm.longitude) || 0
      }
      if (editingItem) {
        await axios.put(`${API_URL}/villes/${editingItem.id}`, villeData, axiosConfig)
      } else {
        await axios.post(`${API_URL}/villes`, villeData, axiosConfig)
      }
      setShowVilleModal(false)
      resetForms()
      loadVilles()
    } catch (error) { 
      console.error('Erreur:', error)
      alert(error.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally { 
      setUploading(false) 
    }
  }

  const handleDeleteVille = async (id) => {
    if (window.confirm('Supprimer cette ville ?')) {
      try {
        await axios.delete(`${API_URL}/villes/${id}`, axiosConfig)
        loadVilles()
      } catch (error) { 
        alert('Impossible de supprimer cette ville')
      }
    }
  }

  // CRUD Stades
  const handleSaveStade = async (e) => {
    e.preventDefault()
    setUploading(true)
    try {
      let imageUrl = stadeForm.imageUrl
      if (selectedImage) {
        imageUrl = await handleImageUpload(selectedImage)
        if (!imageUrl) throw new Error("Upload échoué")
      }
      const stadeData = { 
        ...stadeForm, 
        imageUrl,
        capacite: parseInt(stadeForm.capacite) || 0,
        latitude: parseFloat(stadeForm.latitude) || 0,
        longitude: parseFloat(stadeForm.longitude) || 0,
        villeId: parseInt(stadeForm.villeId)
      }
      if (editingItem) {
        await axios.put(`${API_URL}/stades/${editingItem.id}`, stadeData, axiosConfig)
      } else {
        await axios.post(`${API_URL}/stades`, stadeData, axiosConfig)
      }
      setShowStadeModal(false)
      resetForms()
      loadStades()
    } catch (error) { 
      console.error('Erreur:', error)
      alert(error.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally { 
      setUploading(false) 
    }
  }

  const handleDeleteStade = async (id) => {
    if (window.confirm('Supprimer ce stade ?')) {
      try {
        await axios.delete(`${API_URL}/stades/${id}`, axiosConfig)
        loadStades()
      } catch (error) { 
        alert('Impossible de supprimer ce stade')
      }
    }
  }

  // CRUD Matches
  const handleSaveMatch = async (e) => {
    e.preventDefault()
    setUploading(true)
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
      
      if (editingItem) {
        await axios.put(`${API_URL}/matches/${editingItem.id}`, matchDataToSend, axiosConfig)
      } else {
        await axios.post(`${API_URL}/matches`, matchDataToSend, axiosConfig)
      }
      setShowMatchModal(false)
      resetForms()
      loadMatches()
    } catch (error) { 
      console.error('Erreur:', error)
      alert(error.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally { 
      setUploading(false) 
    }
  }

  const handleDeleteMatch = async (id) => {
    if (window.confirm('Supprimer ce match ?')) {
      try {
        await axios.delete(`${API_URL}/matches/${id}`, axiosConfig)
        loadMatches()
      } catch (error) { 
        alert('Erreur lors de la suppression')
      }
    }
  }

  const resetForms = () => {
    setEditingItem(null)
    setSelectedImage(null)
    setImagePreview(null)
    setVilleForm({ nom: '', pays: 'Maroc', latitude: '', longitude: '', description: '', imageUrl: '' })
    setStadeForm({ nom: '', capacite: '', adresse: '', latitude: '', longitude: '', imageUrl: '', villeId: '' })
    setMatchForm({ homeTeam: '', awayTeam: '', date: '', heure: '', phase: 'Groupes', prixBillet: '', placesDisponibles: '', stadeId: '' })
  }

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const openEditVille = (ville) => {
    setEditingItem(ville)
    setVilleForm(ville)
    setImagePreview(ville.imageUrl)
    setShowVilleModal(true)
  }

  const openEditStade = (stade) => {
    setEditingItem(stade)
    setStadeForm(stade)
    setImagePreview(stade.imageUrl)
    setShowStadeModal(true)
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

  // Filtrage des données
  const filteredMatches = matches.filter(match => {
    const matchesSearch = searchQuery === '' || 
      match.homeTeam?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.awayTeam?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.stadeNom?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCity = filterCity === 'All Cities' || match.villeNom === filterCity
    
    return matchesSearch && matchesCity
  })

  const filteredVilles = villes.filter(ville =>
    searchQuery === '' || ville.nom?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredStades = stades.filter(stade =>
    searchQuery === '' || 
    stade.nom?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stade.villeNom?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getUniqueCities = () => {
    const cities = matches.map(m => m.villeNom).filter(Boolean)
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

  // Navigation items - Seulement Matches, Cities, Stadiums
  const navItems = [
    { id: 'matches', label: 'Matches', icon: 'sports_soccer' },
    { id: 'villes', label: 'Cities', icon: 'location_city' },
    { id: 'stades', label: 'Stadiums', icon: 'stadium' },
  ]

  // Calcul des stats
  const totalCapacity = stades.reduce((sum, s) => sum + (s.capacite || 0), 0)
  const totalStadiums = stades.length
  const totalCities = villes.length
  const totalMatches = matches.length

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-on-surface-variant">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen font-body">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r-0 bg-surface font-headline tracking-tight z-50">
        <div className="p-8">
          <h1 className="text-xl font-bold text-primary">The Atlas Horizon</h1>
          <p className="text-xs text-stone-500 font-medium tracking-widest mt-1">Tournament Admin</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setSearchQuery('')
                setFilterCity('All Cities')
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                activeTab === item.id
                  ? 'text-primary font-bold bg-surface-container-high border-r-4 border-primary'
                  : 'text-stone-600 hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Section déconnexion */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-outline-variant/20">
          <div className="flex items-center gap-3 px-4 py-4 rounded-xl bg-surface-container-low">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-[10px] text-stone-500 uppercase tracking-tighter">System Superuser</p>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors text-stone-500 hover:text-primary"
              title="Déconnexion"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Top Header */}
      <header className="fixed top-0 left-64 right-0 h-16 px-8 bg-white/70 backdrop-blur-md shadow-sm z-40 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-primary text-lg">Atlas Admin Console</span>
          <div className="h-4 w-[1px] bg-outline-variant/30"></div>
          <span className="text-stone-500 capitalize">{activeTab} Management</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative focus-within:ring-2 ring-primary rounded-full transition-all">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">search</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab}...`} 
              className="bg-surface-container-low border-none rounded-full py-1.5 pl-10 pr-4 w-64 text-xs focus:ring-0"
            />
          </div>
          <div className="flex items-center gap-4 text-stone-500">
            <button className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">notifications</button>
            <button className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">settings</button>
            <button className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">help</button>
          </div>
        </div>
      </header>

      {/* Main Content avec pattern zellige */}
      <main className="ml-64 pt-16 min-h-screen zellige-pattern">
        <div className="p-10 max-w-7xl mx-auto">
          
          {/* ==================== SECTION MATCHES ==================== */}
          {activeTab === 'matches' && (
            <>
              {/* Hero Header Section */}
              <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="flex-1">
                  <span className="text-tertiary font-bold tracking-[0.2em] text-xs uppercase mb-2 block">Management Hub</span>
                  <h1 className="font-headline text-5xl font-extrabold text-on-surface leading-tight tracking-tighter">Match <span className="text-primary">Schedule</span></h1>
                  <p className="text-on-surface-variant max-w-md mt-4">Oversee the heartbeat of the 2030 tournament. Configure match logistics, ticket allocations, and stadium readiness.</p>
                </div>
                {/* Filters Group */}
                <div className="flex gap-4 p-2 bg-surface-container-high rounded-xl">
                  <div className="px-4 py-2 bg-surface-container-lowest rounded-lg shadow-sm flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary">calendar_month</span>
                    <select 
                      value={filterMonth}
                      onChange={(e) => setFilterMonth(e.target.value)}
                      className="bg-transparent border-none text-xs font-semibold focus:ring-0 p-0 pr-8"
                    >
                      <option>June 2030</option>
                      <option>July 2030</option>
                    </select>
                  </div>
                  <div className="px-4 py-2 bg-surface-container-lowest rounded-lg shadow-sm flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary">location_on</span>
                    <select 
                      value={filterCity}
                      onChange={(e) => setFilterCity(e.target.value)}
                      className="bg-transparent border-none text-xs font-semibold focus:ring-0 p-0 pr-8"
                    >
                      {getUniqueCities().map(city => (
                        <option key={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <button className="bg-primary text-white p-2 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined">tune</span>
                  </button>
                </div>
              </div>

              {/* Bento Layout Matches - le reste du code des matchs */}
              <div className="grid grid-cols-12 gap-8">
                {/* Primary Match Focus Card */}
                {filteredMatches.length > 0 && (
                  <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl p-1 overflow-hidden relative shadow-sm group">
                    <div className="flex h-full flex-col md:flex-row">
                      <div className="w-full md:w-1/3 relative h-48 md:h-auto overflow-hidden">
                        <img 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          src="https://images.unsplash.com/photo-1522778119026-d647f0594c86?w=800"
                          alt="Stadium"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                          <span className="bg-tertiary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">Opening Match</span>
                        </div>
                      </div>
                      <div className="flex-1 p-8 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-headline text-2xl font-bold mb-1">{filteredMatches[0]?.homeTeam} vs {filteredMatches[0]?.awayTeam}</h3>
                              <div className="flex items-center gap-2 text-stone-500 text-sm">
                                <span className="material-symbols-outlined text-sm">stadium</span>
                                <span>{filteredMatches[0]?.stadeNom}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-primary font-bold text-xl">${filteredMatches[0]?.prixBillet}.00</p>
                              <p className="text-[10px] text-stone-400 uppercase font-medium">Category A</p>
                            </div>
                          </div>
                          <div className="mt-8 flex items-center gap-6">
                            <div className="flex -space-x-3">
                              <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-primary/10 flex items-center justify-center">
                                <span className="text-primary font-bold text-xs">{filteredMatches[0]?.homeTeam?.substring(0, 3).toUpperCase()}</span>
                              </div>
                              <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-secondary/10 flex items-center justify-center">
                                <span className="text-secondary font-bold text-xs">{filteredMatches[0]?.awayTeam?.substring(0, 3).toUpperCase()}</span>
                              </div>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs text-stone-400 font-bold uppercase tracking-widest">Kick-off</span>
                              <span className="text-lg font-bold">{formatDate(filteredMatches[0]?.date)} • {formatTime(filteredMatches[0]?.heure)}</span>
                            </div>
                            <div className="ml-auto">
                              <button 
                                onClick={() => openEditMatch(filteredMatches[0])}
                                className="bg-surface-container-low text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all"
                              >
                                Manage Assets
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Status Summary Card */}
                <div className="col-span-12 lg:col-span-4 bg-primary rounded-xl p-8 text-white relative overflow-hidden shadow-xl">
                  <div className="relative z-10">
                    <span className="text-primary-fixed-dim font-bold text-[10px] tracking-[0.25em] uppercase">Stadium Capacity</span>
                    <h3 className="font-headline text-3xl font-bold mt-2">Inventory Health</h3>
                    <div className="mt-10 space-y-6">
                      <div>
                        <div className="flex justify-between text-xs mb-2">
                          <span className="font-medium">VIP Lounges</span>
                          <span className="font-bold">92% Sold</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-tertiary-fixed w-[92%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-2">
                          <span className="font-medium">General Admission</span>
                          <span className="font-bold">64% Sold</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-white w-[64%]"></div>
                        </div>
                      </div>
                    </div>
                    <button className="mt-12 w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-bold text-sm border border-white/20 hover:bg-white/20 transition-all">
                      Generate Report
                    </button>
                  </div>
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <span className="material-symbols-outlined text-[200px]">confirmation_number</span>
                  </div>
                </div>

                {/* Secondary Match List */}
                <div className="col-span-12 space-y-4">
                  <h4 className="font-headline text-lg font-bold text-stone-400 mt-4 mb-2">Group Schedule</h4>
                  {filteredMatches.slice(1).map((match) => (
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
                        <div className="col-span-1 flex justify-end items-center gap-6">
                          <span className="text-sm font-bold text-secondary">${match.prixBillet}.00</span>
                          <button 
                            onClick={() => openEditMatch(match)}
                            className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors"
                          >
                            <span className="material-symbols-outlined text-stone-400">more_vert</span>
                          </button>
                          <button 
                            onClick={() => handleDeleteMatch(match.id)}
                            className="p-2 hover:bg-error-container/20 rounded-lg transition-colors"
                          >
                            <span className="material-symbols-outlined text-stone-400 hover:text-error">delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="col-span-12 md:col-span-4 lg:col-span-3 bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest">Active Stadiums</span>
                    <span className="material-symbols-outlined text-secondary">domain</span>
                  </div>
                  <div className="text-3xl font-headline font-bold">{totalStadiums} / 12</div>
                  <p className="text-xs text-on-surface-variant mt-2">Operational readiness at 100% for the upcoming week.</p>
                </div>
                <div className="col-span-12 md:col-span-4 lg:col-span-3 bg-surface-container-lowest rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest">Total Revenue</span>
                    <span className="material-symbols-outlined text-tertiary">payments</span>
                  </div>
                  <div className="text-3xl font-headline font-bold">$4.2M</div>
                  <p className="text-xs text-on-surface-variant mt-2">Current cycle ticket sales exceeding projections by 14%.</p>
                </div>
                <div className="col-span-12 md:col-span-4 lg:col-span-6 bg-surface-container-lowest rounded-xl p-6 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest">Next Major Event</span>
                    <h4 className="text-xl font-bold mt-1">Tournament Draw • July 01</h4>
                    <p className="text-xs text-on-surface-variant">Rabat International Conference Center</p>
                  </div>
                  <button className="bg-secondary text-white px-6 py-2.5 rounded-lg font-bold text-xs">Event Details</button>
                </div>
              </div>
            </>
          )}

          {/* ==================== SECTION VILLES (CITIES) ==================== */}
          {activeTab === 'villes' && (
            <>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-background">Host <span className="text-primary">Cities</span></h2>
                  <p className="font-body text-stone-500 mt-2">Manage the urban epicenters of the 2030 Global Tournament.</p>
                </div>
                <button 
                  onClick={() => { resetForms(); setShowVilleModal(true) }}
                  className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-md shadow-lg font-semibold hover:opacity-90 transition-all"
                >
                  <span className="material-symbols-outlined">add_location</span>
                  Add City
                </button>
              </div>

              <div className="grid grid-cols-12 gap-8">
                {/* Featured City Card */}
                {filteredVilles.length > 0 && (
                  <div className="col-span-12 lg:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-highest flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden relative">
                      <img 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src={filteredVilles[0]?.imageUrl || 'https://images.unsplash.com/photo-1579040045862-7e7d8d3a2b9c?w=800'}
                        alt={filteredVilles[0]?.nom}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 text-white">
                        <span className="bg-tertiary-container/90 text-on-tertiary-container text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest mb-2 inline-block">Flagship Host</span>
                        <h3 className="font-headline text-3xl font-bold">{filteredVilles[0]?.nom}</h3>
                      </div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col justify-between">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <p className="text-xs text-stone-500 font-medium">Stadium Association</p>
                            <p className="text-lg font-semibold text-primary">
                              {stades.find(s => s.villeId === filteredVilles[0]?.id)?.nom || 'Multiple Venues'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-stone-500 font-medium">Coordinates</p>
                            <p className="font-mono text-sm">{filteredVilles[0]?.latitude}°, {filteredVilles[0]?.longitude}°</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="text-sm leading-relaxed text-stone-600">{filteredVilles[0]?.description || 'A vibrant host city for the 2030 tournament.'}</p>
                        </div>
                      </div>
                      <div className="flex gap-4 mt-8 pt-6 border-t border-outline-variant/10">
                        <button 
                          onClick={() => openEditVille(filteredVilles[0])}
                          className="flex-1 py-2 bg-surface-container-lowest text-on-surface font-semibold rounded-md border-b-2 border-outline-variant/30 hover:border-primary transition-colors text-sm"
                        >
                          Edit City
                        </button>
                        <button 
                          onClick={() => handleDeleteVille(filteredVilles[0].id)}
                          className="px-4 py-2 text-error hover:bg-error-container/30 rounded-md transition-colors"
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stats/Map Card */}
                <div className="col-span-12 lg:col-span-4 bg-surface-container-low rounded-xl p-6 flex flex-col">
                  <h4 className="font-headline font-bold text-lg mb-4">Geographic Distribution</h4>
                  <div className="flex-1 rounded-lg overflow-hidden bg-surface-container-highest relative group mb-6 h-48">
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-tertiary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-6xl text-primary/30">public</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest p-4 rounded-lg">
                      <p className="text-xs text-stone-500 mb-1">Total Cities</p>
                      <p className="text-2xl font-bold text-secondary">{filteredVilles.length}</p>
                    </div>
                    <div className="bg-surface-container-lowest p-4 rounded-lg">
                      <p className="text-xs text-stone-500 mb-1">Stadiums</p>
                      <p className="text-2xl font-bold text-tertiary">{totalStadiums}</p>
                    </div>
                  </div>
                </div>

                {/* City List Cards */}
                {filteredVilles.slice(1).map((ville) => (
                  <div key={ville.id} className="col-span-12 md:col-span-6 lg:col-span-4 bg-surface-container-lowest rounded-xl p-8 shadow-sm hover:-translate-y-1 transition-transform border-b-4 border-transparent hover:border-primary">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="font-headline text-2xl font-bold">{ville.nom}</h3>
                        <p className="text-xs text-stone-500 font-mono">{ville.latitude}°, {ville.longitude}°</p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">location_city</span>
                      </div>
                    </div>
                    <div className="space-y-4 mb-8">
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">Stadium</p>
                        <p className="text-sm font-semibold">
                          {stades.find(s => s.villeId === ville.id)?.nom || 'Venue TBD'}
                        </p>
                      </div>
                      <p className="text-sm text-stone-600 line-clamp-2">{ville.description || 'A host city for the 2030 tournament.'}</p>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => openEditVille(ville)}
                        className="flex-1 py-2 text-xs font-bold uppercase tracking-widest text-primary border border-primary/20 rounded hover:bg-primary hover:text-white transition-colors"
                      >
                        Manage
                      </button>
                      <button 
                        onClick={() => handleDeleteVille(ville.id)}
                        className="p-2 text-stone-400 hover:text-error transition-colors"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* City Readiness Banner */}
              <div className="mt-8">
                <div className="bg-on-background text-surface rounded-xl p-10 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
                    <span className="material-symbols-outlined text-[200px]">explore</span>
                  </div>
                  <div className="relative z-10 text-center md:text-left">
                    <h4 className="font-headline text-2xl font-bold text-tertiary-fixed">City Readiness Audit</h4>
                    <p className="text-surface/70 mt-2 max-w-md">92% of host cities have completed primary infrastructure upgrades for the 2030 tournament cycle.</p>
                  </div>
                  <div className="flex gap-12 relative z-10">
                    <div className="text-center">
                      <span className="block text-4xl font-bold text-white">{totalCities}</span>
                      <span className="text-[10px] uppercase tracking-widest text-surface/50 font-bold">Host Cities</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-4xl font-bold text-white">{totalStadiums}</span>
                      <span className="text-[10px] uppercase tracking-widest text-surface/50 font-bold">Stadiums</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-4xl font-bold text-white">{totalMatches}</span>
                      <span className="text-[10px] uppercase tracking-widest text-surface/50 font-bold">Matches</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ==================== SECTION STADES (STADIUMS) ==================== */}
          {activeTab === 'stades' && (
            <>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface">Venue <span className="text-primary">Inventory</span></h2>
                  <p className="text-on-surface-variant mt-2">Real-time infrastructure tracking and logistics.</p>
                </div>
                <button 
                  onClick={() => { resetForms(); setShowStadeModal(true) }}
                  className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-md shadow-lg font-semibold hover:opacity-90 transition-all"
                >
                  <span className="material-symbols-outlined">add</span>
                  Add Stadium
                </button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-surface-container-highest p-8 relative overflow-hidden rounded-xl">
                  <div className="relative z-10">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Total Capacity</p>
                    <h3 className="text-4xl font-headline font-extrabold text-on-surface">{totalCapacity.toLocaleString()}</h3>
                    <p className="text-sm text-stone-600 mt-2">Across {totalStadiums} World-Class Venues</p>
                  </div>
                  <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl opacity-5 text-primary">groups</span>
                </div>
                <div className="bg-primary text-on-primary p-8 relative overflow-hidden rounded-xl">
                  <div className="relative z-10">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Completion Progress</p>
                    <h3 className="text-4xl font-headline font-extrabold">92%</h3>
                    <div className="w-full bg-white/20 h-1.5 mt-4 rounded-full overflow-hidden">
                      <div className="bg-white h-full w-[92%]"></div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl opacity-10">stadium</span>
                </div>
                <div className="bg-tertiary-container text-on-tertiary-container p-8 relative overflow-hidden rounded-xl">
                  <div className="relative z-10">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Global Readiness</p>
                    <h3 className="text-4xl font-headline font-extrabold italic">PRESTIGE</h3>
                    <p className="text-sm mt-2 opacity-90">FIFA Elite Standards Met</p>
                  </div>
                  <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl opacity-10">verified</span>
                </div>
              </div>

              {/* Stadiums Table */}
              <div className="bg-surface-container-lowest shadow-sm rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low">
                      <tr className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        <th className="px-8 py-5">Stadium Venue</th>
                        <th className="px-8 py-5">City Location</th>
                        <th className="px-8 py-5">Max Capacity</th>
                        <th className="px-8 py-5">GPS Coordinates</th>
                        <th className="px-8 py-5">Operational Status</th>
                        <th className="px-8 py-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high">
                      {filteredStades.map((stade) => (
                        <tr key={stade.id} className="hover:bg-surface-container/30 transition-colors group">
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100">
                                <img 
                                  src={stade.imageUrl || 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=100'} 
                                  alt={stade.nom}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-bold text-on-surface">{stade.nom}</p>
                                <p className="text-xs text-stone-500">Tier 1 Elite Venue</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6 text-on-surface-variant font-medium">{stade.villeNom}</td>
                          <td className="px-8 py-6">
                            <span className="bg-secondary-container/20 text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">{stade.capacite?.toLocaleString()}</span>
                          </td>
                          <td className="px-8 py-6 font-mono text-xs text-stone-500">{stade.latitude}°, {stade.longitude}°</td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-green-500"></span>
                              <span className="text-xs font-bold text-green-700">Ready</span>
                            </div>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <button 
                              onClick={() => openEditStade(stade)}
                              className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-stone-400 group-hover:text-primary"
                            >
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button 
                              onClick={() => handleDeleteStade(stade.id)}
                              className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-stone-400 group-hover:text-error"
                            >
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="px-8 py-6 bg-surface-container-low/50 flex items-center justify-between">
                  <p className="text-xs text-stone-500 font-medium">Showing <span className="text-on-surface">1 - {filteredStades.length}</span> of {totalStadiums} stadiums</p>
                  <div className="flex gap-2">
                    <button className="px-4 py-1.5 text-xs font-bold bg-surface border border-outline-variant text-stone-400 cursor-not-allowed">PREV</button>
                    <button className="px-4 py-1.5 text-xs font-bold bg-primary text-on-primary">1</button>
                    <button className="px-4 py-1.5 text-xs font-bold bg-surface border border-outline-variant hover:bg-surface-container-high transition-colors">2</button>
                    <button className="px-4 py-1.5 text-xs font-bold bg-surface border border-outline-variant hover:bg-surface-container-high transition-colors">NEXT</button>
                  </div>
                </div>
              </div>

              {/* Secondary Insights Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12 mb-20">
                <div className="bg-surface-container-low p-10 flex flex-col relative min-h-[400px] rounded-xl">
                  <div className="absolute inset-0 z-0 opacity-20 pointer-events-none zellige-pattern"></div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-headline font-bold mb-4">Strategic Geography</h3>
                    <p className="text-sm text-stone-600 mb-8 max-w-sm">Stadium locations are optimized for high-speed rail connectivity between major Atlantic and Mediterranean hubs.</p>
                  </div>
                  <div className="flex-1 bg-surface shadow-inner rounded-md overflow-hidden relative border-8 border-surface-container-highest">
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-tertiary/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-6xl text-primary/40">map</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-secondary p-8 text-on-secondary rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-lg">Infrastructure Audit</h4>
                      <p className="text-sm opacity-80">Next stadium safety inspection scheduled for Mar 2025.</p>
                    </div>
                    <span className="material-symbols-outlined text-4xl">history_edu</span>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-tertiary-container/30 p-6 rounded-xl">
                      <span className="material-symbols-outlined text-tertiary-container mb-4">engineering</span>
                      <h5 className="font-bold text-sm">Labor Workforce</h5>
                      <p className="text-2xl font-headline font-bold text-on-tertiary-container">12,400+</p>
                      <p className="text-[10px] uppercase font-bold text-stone-500 mt-1">Active Personnel</p>
                    </div>
                    <div className="bg-surface-container-highest p-6 rounded-xl">
                      <span className="material-symbols-outlined text-primary mb-4">eco</span>
                      <h5 className="font-bold text-sm">Sustainability</h5>
                      <p className="text-2xl font-headline font-bold text-on-surface">LEED Gold</p>
                      <p className="text-[10px] uppercase font-bold text-stone-500 mt-1">Certified Status</p>
                    </div>
                  </div>
                  <div className="bg-surface-container-lowest p-8 border-l-4 border-primary rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-primary text-sm">warning</span>
                      <p className="text-xs font-bold text-primary uppercase">Critical Update</p>
                    </div>
                    <p className="text-on-surface font-bold">Fez Stadium Renovation Ahead of Schedule</p>
                    <p className="text-sm text-stone-500 mt-1">Early delivery of the pitch irrigation system confirms a July handover for the venue.</p>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </main>

      {/* FAB Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => {
            if (activeTab === 'matches') { resetForms(); setShowMatchModal(true) }
            else if (activeTab === 'villes') { resetForms(); setShowVilleModal(true) }
            else if (activeTab === 'stades') { resetForms(); setShowStadeModal(true) }
          }}
          className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        >
          <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">add</span>
        </button>
      </div>

      {/* Modals (Modal Ville, Modal Stade, Modal Match - identiques à avant) */}
      {/* Modal Ville */}
      {showVilleModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl w-full max-w-md shadow-2xl border border-white/20 overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-primary/80 p-6 flex justify-between items-center">
              <h3 className="text-xl font-bold font-headline text-white">{editingItem ? 'Edit' : 'Add'} City</h3>
              <button onClick={() => { setShowVilleModal(false); resetForms() }} className="text-white/80 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSaveVille} className="p-8 space-y-4">
              {imagePreview && (
                <div className="mb-4">
                  <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-xl" />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Image</label>
                <input type="file" accept="image/*" onChange={handleImageSelect} className="w-full text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">City Name</label>
                <input type="text" required value={villeForm.nom} onChange={(e) => setVilleForm({...villeForm, nom: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Country</label>
                <input type="text" required value={villeForm.pays} onChange={(e) => setVilleForm({...villeForm, pays: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Latitude</label>
                  <input type="number" step="any" value={villeForm.latitude} onChange={(e) => setVilleForm({...villeForm, latitude: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Longitude</label>
                  <input type="number" step="any" value={villeForm.longitude} onChange={(e) => setVilleForm({...villeForm, longitude: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Description</label>
                <textarea value={villeForm.description} onChange={(e) => setVilleForm({...villeForm, description: e.target.value})} rows="3"
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => { setShowVilleModal(false); resetForms() }} 
                  className="flex-1 px-6 py-3 border-2 border-white/20 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-white/5 transition-all">
                  Cancel
                </button>
                <button type="submit" disabled={uploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-bold text-sm rounded-xl shadow-lg transition-all">
                  {uploading ? 'Uploading...' : (editingItem ? 'Save' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Stade */}
      {showStadeModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl w-full max-w-md shadow-2xl border border-white/20 overflow-hidden">
            <div className="bg-gradient-to-r from-secondary to-secondary/80 p-6 flex justify-between items-center">
              <h3 className="text-xl font-bold font-headline text-white">{editingItem ? 'Edit' : 'Add'} Stadium</h3>
              <button onClick={() => { setShowStadeModal(false); resetForms() }} className="text-white/80 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSaveStade} className="p-8 space-y-4">
              {imagePreview && (
                <div className="mb-4">
                  <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-xl" />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Image</label>
                <input type="file" accept="image/*" onChange={handleImageSelect} className="w-full text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Stadium Name</label>
                <input type="text" required value={stadeForm.nom} onChange={(e) => setStadeForm({...stadeForm, nom: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">City</label>
                <select required value={stadeForm.villeId} onChange={(e) => setStadeForm({...stadeForm, villeId: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3 focus:ring-0 transition-all">
                  <option value="">Select a city</option>
                  {villes.map(ville => <option key={ville.id} value={ville.id}>{ville.nom}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Capacity</label>
                <input type="number" value={stadeForm.capacite} onChange={(e) => setStadeForm({...stadeForm, capacite: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Address</label>
                <input type="text" value={stadeForm.adresse} onChange={(e) => setStadeForm({...stadeForm, adresse: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Latitude</label>
                  <input type="number" step="any" value={stadeForm.latitude} onChange={(e) => setStadeForm({...stadeForm, latitude: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Longitude</label>
                  <input type="number" step="any" value={stadeForm.longitude} onChange={(e) => setStadeForm({...stadeForm, longitude: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
              </div>
              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => { setShowStadeModal(false); resetForms() }} 
                  className="flex-1 px-6 py-3 border-2 border-white/20 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-white/5 transition-all">
                  Cancel
                </button>
                <button type="submit" disabled={uploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-secondary to-secondary/80 text-white font-bold text-sm rounded-xl shadow-lg transition-all">
                  {uploading ? 'Uploading...' : (editingItem ? 'Save' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Home Team</label>
                  <input type="text" required value={matchForm.homeTeam} onChange={(e) => setMatchForm({...matchForm, homeTeam: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Away Team</label>
                  <input type="text" required value={matchForm.awayTeam} onChange={(e) => setMatchForm({...matchForm, awayTeam: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Date</label>
                  <input type="date" required value={matchForm.date} onChange={(e) => setMatchForm({...matchForm, date: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Time</label>
                  <input type="time" value={matchForm.heure} onChange={(e) => setMatchForm({...matchForm, heure: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Stadium</label>
                <select required value={matchForm.stadeId} onChange={(e) => setMatchForm({...matchForm, stadeId: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all">
                  <option value="">Select a stadium</option>
                  {stades.map(stade => <option key={stade.id} value={stade.id}>{stade.nom} ({stade.villeNom})</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Phase</label>
                  <select value={matchForm.phase} onChange={(e) => setMatchForm({...matchForm, phase: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all">
                    <option>Groupes</option>
                    <option>Huitièmes</option>
                    <option>Quarts</option>
                    <option>Demi-finale</option>
                    <option>Finale</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Ticket Price (€)</label>
                  <input type="number" step="0.01" required value={matchForm.prixBillet} onChange={(e) => setMatchForm({...matchForm, prixBillet: e.target.value})} 
                    className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Available Seats</label>
                <input type="number" required value={matchForm.placesDisponibles} onChange={(e) => setMatchForm({...matchForm, placesDisponibles: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-tertiary rounded-xl px-4 py-3 focus:ring-0 transition-all" />
              </div>
              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => { setShowMatchModal(false); resetForms() }} 
                  className="flex-1 px-6 py-3 border-2 border-white/20 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-white/5 transition-all">
                  Cancel
                </button>
                <button type="submit" disabled={uploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-tertiary to-tertiary/80 text-white font-bold text-sm rounded-xl shadow-lg transition-all">
                  {uploading ? 'Saving...' : (editingItem ? 'Save' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin