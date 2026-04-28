// src/pages/ActivitiesHome.jsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const ActivitiesHome = () => {
  const location = useLocation()
  const [activites, setActivites] = useState([])
  const [filteredActivites, setFilteredActivites] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedVille, setSelectedVille] = useState('')
  const [villes, setVilles] = useState([])

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/culinary', label: 'Culinary' }, 
    { path: '/activities', label: 'Activities' },
    { path: '/faq', label: 'Faq' },
  ]

  const API_URL = 'http://localhost:8080/api'

  // Récupérer les activités depuis l'endpoint public
  useEffect(() => {
    const fetchActivites = async () => {
      try {
        const response = await fetch(`${API_URL}/activites`)
        
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des activités')
        }
        
        const data = await response.json()
        
        // Les données sont déjà filtrées par actif=true côté backend
        setActivites(data)
        setFilteredActivites(data)
        
        // Extraire les villes uniques pour le filtre
        const uniqueVilles = [...new Set(data.map(a => a.ville))].sort()
        setVilles(uniqueVilles)
      } catch (error) {
        console.error('Erreur:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchActivites()
  }, [])

  // Filtrer les activités en fonction de la recherche et de la ville sélectionnée
  useEffect(() => {
    let filtered = [...activites]

    if (searchTerm) {
      filtered = filtered.filter(activite =>
        activite.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activite.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedVille) {
      filtered = filtered.filter(activite => activite.ville === selectedVille)
    }

    setFilteredActivites(filtered)
  }, [searchTerm, selectedVille, activites])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleVilleChange = (e) => {
    setSelectedVille(e.target.value)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-on-surface-variant">Chargement des activités...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm flex justify-between items-center px-8 h-20 max-w-full">
        <Link to="/" className="text-2xl font-black text-red-900 tracking-tighter font-headline">
          The Atlas Horizon
        </Link>
        
        <div className="hidden md:flex space-x-10 items-center">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-headline font-bold text-sm tracking-tight transition-colors ${
                location.pathname === item.path
                  ? 'text-red-800 border-b-2 border-red-800 pb-1'
                  : 'text-stone-600 hover:text-red-700'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <Link 
            to="/login"
            className="px-4 py-2 text-sm font-bold text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-all"
          >
            Login
          </Link>
          <Link 
            to="/signup"
            className="px-4 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary-container transition-all shadow-md"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-grow pb-24 md:pb-0 mt-20">
        {/* Hero Section */}
        <section className="relative h-[616px] min-h-[500px] w-full flex items-center justify-center overflow-hidden">
          <img 
            alt="Sahara Desert" 
            className="absolute inset-0 w-full h-full object-cover object-center z-0" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXtDwuEXgdjxMMm5s6wRj5K5S1VDbYiyWKI6R62vsJxciJIgVagj7J1lIojXSu1jtaqU497nnJOiz6ge0HCtP0IZV6RQHKvhZIW_tn6VvuH1NB9oOL84z1kS67QSTLXc7p8zH2DOmbL4tCNqtjhX_QAWDmV6Oys_F5ZX43av_CXZrAchZDJj6WTm1GTIZRtmW4SPC_UXng2POP6DQcS62SqiZ4d_i2LMUKwMuxwz0PMOmbuJDNl9TxKH1VdfweOS1lCwPW7mmvlbc"
          />
          <div className="absolute inset-0 z-0 bg-primary-fixed-dim/5 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(158, 4, 24, 0.1) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10 bg-[rgba(255,248,243,0.7)] backdrop-blur-[20px] p-8 md:p-12 rounded-xl border border-outline-variant/15 shadow-[0_32px_48px_rgba(34,26,15,0.06)] max-w-4xl mx-4 text-center mt-12 md:mt-0">
            <h1 className="font-headline text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-primary mb-6 leading-tight tracking-tight">
              Découvrez les meilleures activités au Maroc
            </h1>
            <p className="font-body text-lg md:text-xl text-on-surface-variant mb-8 max-w-2xl mx-auto">
              Vivez l'essence de l'hospitalité marocaine à travers des expériences inoubliables en marge de la Coupe du Monde 2030.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 bg-surface-container-lowest p-2 rounded-xl shadow-sm border border-outline-variant/15 w-full max-w-3xl mx-auto">
              <div className="flex-1 flex items-center bg-surface-container-low px-4 py-3 rounded-lg border-b-2 border-outline-variant focus-within:border-primary transition-colors">
                <span className="material-symbols-outlined text-tertiary mr-3">search</span>
                <input 
                  className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-on-surface-variant/70 font-body outline-none" 
                  placeholder="Rechercher une activité..." 
                  type="text"
                  value={searchTerm}
                  onChange={handleSearch}
                />
              </div>
              <div className="flex-1 flex items-center bg-surface-container-low px-4 py-3 rounded-lg border-b-2 border-outline-variant focus-within:border-primary transition-colors">
                <span className="material-symbols-outlined text-tertiary mr-3">location_on</span>
                <select 
                  className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-body outline-none appearance-none"
                  value={selectedVille}
                  onChange={handleVilleChange}
                >
                  <option value="">Toutes les villes</option>
                  {villes.map(ville => (
                    <option key={ville} value={ville}>{ville}</option>
                  ))}
                </select>
              </div>
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setSelectedVille('')
                }}
                className="bg-primary text-on-primary px-8 py-3 rounded-lg font-headline font-semibold bg-gradient-to-br from-primary to-primary-container shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Réinitialiser</span>
                <span className="material-symbols-outlined text-sm">refresh</span>
              </button>
            </div>
          </div>
        </section>

        {/* Activities Grid Section */}
        <section className="max-w-[1920px] mx-auto px-6 py-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">
                Expériences Recommandées
              </h2>
              <p className="font-body text-on-surface-variant">
                {filteredActivites.length} activité(s) trouvée(s)
              </p>
            </div>
          </div>

          {filteredActivites.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-outline-variant">search_off</span>
              <p className="mt-4 text-on-surface-variant text-lg">Aucune activité trouvée pour votre recherche.</p>
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setSelectedVille('')
                }}
                className="mt-4 text-primary font-semibold hover:underline"
              >
                Voir toutes les activités
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredActivites.map((activite, index) => (
                <div 
                  key={activite.id}
                  className={`group relative bg-surface-container-highest rounded-xl overflow-hidden flex flex-col h-full border border-outline-variant/15 transform hover:-translate-y-1 transition-transform duration-300 ${
                    index === 1 ? 'md:translate-y-6' : ''
                  }`}
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    {activite.imageUrl ? (
                      <img 
                        alt={activite.nom} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        src={activite.imageUrl}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Image+non+disponible'
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-surface-container-low flex items-center justify-center">
                        <span className="material-symbols-outlined text-5xl text-outline-variant">image_not_supported</span>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-secondary-fixed-dim/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm text-on-secondary-fixed-variant">location_on</span>
                      <span className="font-label text-xs font-semibold text-on-secondary-fixed-variant uppercase tracking-wider">
                        {activite.ville}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-headline text-xl font-bold text-on-surface leading-tight flex-1">
                        {activite.nom}
                      </h3>
                      <span className="font-headline text-lg font-extrabold text-primary whitespace-nowrap ml-4">
                        {activite.prix} DH
                      </span>
                    </div>
                    
                    <p className="font-body text-sm text-on-surface-variant mb-6 flex-grow line-clamp-3">
                      {activite.description || 'Aucune description disponible pour cette activité.'}
                    </p>
                    
                    {activite.nomPrestataire && (
                      <div className="mb-4 text-xs text-on-surface-variant">
                        <span className="font-semibold">Prestataire:</span> {activite.nomPrestataire}
                      </div>
                    )}
                    
                    <div className="flex gap-3 mt-auto">
                      {/* Bouton Détails - Navigation vers page de détail */}
                      <Link 
                        to={`/activity/${activite.id}`}
                        className="flex-1 bg-surface-container-lowest text-primary border border-outline-variant/50 py-2.5 rounded-lg font-semibold text-sm hover:bg-surface-container-low transition-colors text-center"
                      >
                        Détails
                      </Link>
                      {/* Bouton Réserver - Navigation directe vers réservation si connecté, sinon login */}
                      <Link
                        to={sessionStorage.getItem('token') ? `/activity/${activite.id}/book` : '/login'}
                        state={!sessionStorage.getItem('token') ? { from: `/activity/${activite.id}` } : {}}
                        className="flex-1 bg-[#25D366] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2 shadow-sm"
                      >
                        <span className="material-symbols-outlined text-base">chat</span> 
                        Réserver
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* BottomNavBar (Mobile) */}
      <nav className="md:hidden bg-[#fff8f3]/80 backdrop-blur-lg shadow-[0_-8px_32px_rgba(0,0,0,0.06)] fixed bottom-0 w-full rounded-t-[2.5rem] z-50 flex justify-around items-end px-4 pb-6 pt-3">
        <Link to="/" className="flex flex-col items-center justify-center text-[#735c00] opacity-70 hover:opacity-100 transition-all duration-300">
          <span className="material-symbols-outlined mb-1">home</span>
          <span className="text-[10px] font-['Be_Vietnam_Pro'] uppercase tracking-widest">Home</span>
        </Link>
        <Link to="/activities" className="flex flex-col items-center justify-center bg-[#9e0418] text-white rounded-2xl px-6 py-2 -translate-y-2 transition-all duration-300">
          <span className="material-symbols-outlined mb-1">explore</span>
          <span className="text-[10px] font-['Be_Vietnam_Pro'] uppercase tracking-widest">Explore</span>
        </Link>
        <Link to="/culinary" className="flex flex-col items-center justify-center text-[#735c00] opacity-70 hover:opacity-100 transition-all duration-300">
          <span className="material-symbols-outlined mb-1">restaurant</span>
          <span className="text-[10px] font-['Be_Vietnam_Pro'] uppercase tracking-widest">Food</span>
        </Link>
        <Link to="/login" className="flex flex-col items-center justify-center text-[#735c00] opacity-70 hover:opacity-100 transition-all duration-300">
          <span className="material-symbols-outlined mb-1">person</span>
          <span className="text-[10px] font-['Be_Vietnam_Pro'] uppercase tracking-widest">Profile</span>
        </Link>
      </nav>

      {/* Footer */}
      <footer className="bg-[#1a140b] w-full mt-20 border-t border-[#735c00]/20 flex flex-col md:flex-row justify-between items-center px-12 py-16 gap-8 pb-32 md:pb-16">
        <div className="text-xl font-['Epilogue'] text-[#f5e6d3] font-black uppercase">
          The Atlas Horizon
        </div>
        <div className="font-['Be_Vietnam_Pro'] text-xs font-light text-[#f5e6d3]/60 text-center md:text-left">
          © 2030 The Atlas Horizon. All rights reserved. Moroccan Hospitality Meets Global Excellence.
        </div>
        <div className="flex gap-4 font-['Be_Vietnam_Pro'] text-xs font-light flex-wrap justify-center">
          <Link to="/privacy" className="text-[#f5e6d3]/60 hover:text-[#c1272d] transition-colors">Privacy Policy</Link>
          <Link to="/partner" className="text-[#f5e6d3]/60 hover:text-[#c1272d] transition-colors">Partner with Us</Link>
          <Link to="/guides" className="text-[#f5e6d3] underline hover:text-[#c1272d] transition-colors">Travel Guides</Link>
          <Link to="/contact" className="text-[#f5e6d3]/60 hover:text-[#c1272d] transition-colors">Contact Support</Link>
        </div>
      </footer>
    </div>
  )
}

export default ActivitiesHome