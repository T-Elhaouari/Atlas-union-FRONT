// Admin.jsx - Version complète avec la section Activités ajoutée
import { useState, useEffect } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'

const API_URL = 'http://localhost:8080/api/admin'

const Admin = () => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  
  const getToken = () => sessionStorage.getItem('token')

  // Vérification ADMIN
  useEffect(() => {
    const token = getToken()
    const userRole = sessionStorage.getItem('userRole')
    
    if (!token || userRole !== 'ADMIN') {
      navigate('/login')
    } else {
      setLoading(false)
    }
  }, [navigate])

  // Nettoyer les messages
  useEffect(() => {
    if (errorMessage || successMessage) {
      const timer = setTimeout(() => {
        setErrorMessage('')
        setSuccessMessage('')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [errorMessage, successMessage])

  const handleLogout = () => {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('userRole')
    sessionStorage.removeItem('userEmail')
    sessionStorage.removeItem('step')
    navigate('/login')
  }

  const navItems = [
    { id: 'activites', label: 'Activités', icon: 'tour', path: '/admin/activites' },  // NOUVEAU - Ajouté
    { id: 'matches', label: 'Matches', icon: 'sports_soccer', path: '/admin/matches' },
    { id: 'villes', label: 'Cities', icon: 'location_city', path: '/admin/villes' },
    { id: 'stades', label: 'Stadiums', icon: 'stadium', path: '/admin/stades' },
    { id: 'stats', label: 'Statistics', icon: 'analytics', path: '/admin/stats' },
  ]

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
      {/* Messages */}
      {errorMessage && (
        <div className="fixed top-20 right-4 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg">
          {errorMessage}
        </div>
      )}
      {successMessage && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          {successMessage}
        </div>
      )}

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
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                location.pathname === item.path
                  ? 'text-primary font-bold bg-surface-container-high border-r-4 border-primary'
                  : 'text-stone-600 hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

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
            >
              <span className="material-symbols-outlined text-lg">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Top Header */}
      <header className="fixed top-0 left-64 right-0 h-16 px-8 bg-white/70 backdrop-blur-md shadow-sm z-40 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-primary text-lg"></span>
          <div className="h-4 w-[1px] bg-outline-variant/30"></div>
          <span className="text-stone-500 capitalize">
          
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-stone-500">
            <button className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">notifications</button>
            <button className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">settings</button>
            <button className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">help</button>
          </div>
        </div>
      </header>

      {/* Main Content - Outlet for nested routes */}
      <main className="ml-64 pt-16 min-h-screen">
        <div className="p-10 max-w-7xl mx-auto">
          <Outlet context={{ 
            setErrorMessage, 
            setSuccessMessage,
            API_URL
          }} />
        </div>
      </main>
    </div>
  )
}

export default Admin