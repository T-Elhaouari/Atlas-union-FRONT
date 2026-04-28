// StadesPage.jsx
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import axios from 'axios'

const StadesPage = () => {
  const { setErrorMessage, setSuccessMessage, API_URL } = useOutletContext()
  const [stades, setStades] = useState([])
  const [villes, setVilles] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showStadeModal, setShowStadeModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [stadeForm, setStadeForm] = useState({ 
    nom: '', capacite: '', adresse: '', latitude: '', longitude: '', imageUrl: '', villeId: '' 
  })

  const getToken = () => sessionStorage.getItem('token')
  
  // 🔥 FONCTION POUR OBTENIR L'URL COMPLÈTE DE L'IMAGE
  const getFullImageUrl = (imagePath) => {
    if (!imagePath) return null
    if (imagePath.startsWith('http')) return imagePath
    if (imagePath.startsWith('data:')) return imagePath
    // Ajouter le base URL si nécessaire
    return `http://localhost:8080${imagePath}`
  }

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      await Promise.all([loadStades(), loadVilles()])
    } catch (error) { 
      console.error('Erreur:', error)
    } finally { 
      setLoading(false) 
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

  const handleImageUpload = async (file) => {
    if (!file) return null
    const formData = new FormData()
    formData.append('file', file)
    try {
      const token = getToken()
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
      
      const token = getToken()
      const config = { headers: { 'Authorization': `Bearer ${token}` } }
      
      if (editingItem) {
        await axios.put(`${API_URL}/stades/${editingItem.id}`, stadeData, config)
        setSuccessMessage('✅ Stade modifié avec succès')
      } else {
        await axios.post(`${API_URL}/stades`, stadeData, config)
        setSuccessMessage('✅ Stade ajouté avec succès')
      }
      setShowStadeModal(false)
      resetForms()
      loadStades()
    } catch (error) { 
      console.error('Erreur:', error)
      setErrorMessage(error.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally { 
      setUploading(false) 
    }
  }

  const handleDeleteStade = async (id) => {
    if (window.confirm('⚠️ Supprimer ce stade ?')) {
      try {
        const token = getToken()
        await axios.delete(`${API_URL}/stades/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        setSuccessMessage('✅ Stade supprimé avec succès')
        loadStades()
      } catch (error) { 
        if (error.response?.status === 400) {
          setErrorMessage('❌ Impossible de supprimer ce stade car il a des matches associés')
        } else {
          setErrorMessage('❌ Erreur lors de la suppression')
        }
      }
    }
  }

  const resetForms = () => {
    setEditingItem(null)
    setSelectedImage(null)
    setImagePreview(null)
    setStadeForm({ nom: '', capacite: '', adresse: '', latitude: '', longitude: '', imageUrl: '', villeId: '' })
  }

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const openEditStade = (stade) => {
    setEditingItem(stade)
    setStadeForm(stade)
    // 🔥 Pour l'aperçu, utiliser l'URL complète
    setImagePreview(getFullImageUrl(stade.imageUrl))
    setShowStadeModal(true)
  }

  const filteredStades = stades.filter(stade =>
    searchQuery === '' || 
    stade.nom?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stade.villeNom?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalCapacity = stades.reduce((sum, s) => sum + (s.capacite || 0), 0)
  const totalStadiums = stades.length

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-on-surface-variant">Loading stadiums...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface">Venue <span className="text-primary">Inventory</span></h2>
          <p className="text-on-surface-variant mt-2">Real-time infrastructure tracking and logistics.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">search</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stadiums..." 
              className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 w-64 text-sm focus:ring-0"
            />
          </div>
          <button onClick={() => { resetForms(); setShowStadeModal(true) }} className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-md shadow-lg font-semibold hover:opacity-90 transition-all">
            <span className="material-symbols-outlined">add</span>
            Add Stadium
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-surface-container-highest p-8 relative overflow-hidden rounded-xl">
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Total Capacity</p>
            <h3 className="text-4xl font-headline font-extrabold text-on-surface">{totalCapacity.toLocaleString()}</h3>
            <p className="text-sm text-stone-600 mt-2">Across {totalStadiums} World-Class Venues</p>
          </div>
        </div>
        <div className="bg-primary text-on-primary p-8 relative overflow-hidden rounded-xl">
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Completion Progress</p>
            <h3 className="text-4xl font-headline font-extrabold">92%</h3>
            <div className="w-full bg-white/20 h-1.5 mt-4 rounded-full overflow-hidden">
              <div className="bg-white h-full w-[92%]"></div>
            </div>
          </div>
        </div>
        <div className="bg-tertiary-container text-on-tertiary-container p-8 relative overflow-hidden rounded-xl">
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Global Readiness</p>
            <h3 className="text-4xl font-headline font-extrabold italic">PRESTIGE</h3>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest shadow-sm rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low">
              <tr className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                <th className="px-8 py-5">Stadium Venue</th>
                <th className="px-8 py-5">City Location</th>
                <th className="px-8 py-5">Max Capacity</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              {filteredStades.map((stade) => (
                <tr key={stade.id} className="hover:bg-surface-container/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100">
                        {/* 🔥 CORRECTION: Utiliser getFullImageUrl pour l'image du stade */}
                        <img 
                          src={getFullImageUrl(stade.imageUrl) || 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=100'} 
                          alt={stade.nom} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=100';
                          }}
                        />
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{stade.nom}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-on-surface-variant font-medium">{stade.villeNom}</td>
                  <td className="px-8 py-6">
                    <span className="bg-secondary-container/20 text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">{stade.capacite?.toLocaleString()}</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button onClick={() => openEditStade(stade)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-stone-400 group-hover:text-primary">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button onClick={() => handleDeleteStade(stade.id)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-stone-400 group-hover:text-error">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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
              {/* 🔥 CORRECTION: Afficher l'aperçu de l'image avec l'URL complète */}
              {imagePreview && (
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-full h-32 object-cover rounded-xl mb-4"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <input type="file" accept="image/*" onChange={handleImageSelect} className="w-full text-sm" />
              <input 
                type="text" 
                placeholder="Stadium Name" 
                required 
                value={stadeForm.nom} 
                onChange={(e) => setStadeForm({...stadeForm, nom: e.target.value})} 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3" 
              />
              <select 
                required 
                value={stadeForm.villeId} 
                onChange={(e) => setStadeForm({...stadeForm, villeId: e.target.value})} 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3"
              >
                <option value="">Select a city</option>
                {villes.map(ville => <option key={ville.id} value={ville.id}>{ville.nom}</option>)}
              </select>
              <input 
                type="number" 
                placeholder="Capacity" 
                value={stadeForm.capacite} 
                onChange={(e) => setStadeForm({...stadeForm, capacite: e.target.value})} 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3" 
              />
              <input 
                type="text" 
                placeholder="Address" 
                value={stadeForm.adresse} 
                onChange={(e) => setStadeForm({...stadeForm, adresse: e.target.value})} 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3" 
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" 
                  step="any" 
                  placeholder="Latitude" 
                  value={stadeForm.latitude} 
                  onChange={(e) => setStadeForm({...stadeForm, latitude: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3" 
                />
                <input 
                  type="number" 
                  step="any" 
                  placeholder="Longitude" 
                  value={stadeForm.longitude} 
                  onChange={(e) => setStadeForm({...stadeForm, longitude: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-secondary rounded-xl px-4 py-3" 
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => { setShowStadeModal(false); resetForms() }} 
                  className="flex-1 px-6 py-3 border-2 border-white/20 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={uploading} 
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-secondary to-secondary/80 text-white font-bold text-sm rounded-xl shadow-lg transition-all"
                >
                  {uploading ? 'Uploading...' : (editingItem ? 'Save' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default StadesPage