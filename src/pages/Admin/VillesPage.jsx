// VillesPage.jsx
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import axios from 'axios'

const VillesPage = () => {
  const { setErrorMessage, setSuccessMessage, API_URL } = useOutletContext()
  const [villes, setVilles] = useState([])
  const [stades, setStades] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showVilleModal, setShowVilleModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [villeForm, setVilleForm] = useState({ 
    nom: '', pays: 'Maroc', latitude: '', longitude: '', description: '', imageUrl: '' 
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
      await Promise.all([loadVilles(), loadStades()])
    } catch (error) { 
      console.error('Erreur:', error)
    } finally { 
      setLoading(false) 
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
      // 🔥 Retourne l'URL complète ou relative selon le backend
      return response.data.url
    } catch (error) {
      console.error('Erreur upload:', error)
      return null
    }
  }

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
      
      const token = getToken()
      const config = { headers: { 'Authorization': `Bearer ${token}` } }
      
      if (editingItem) {
        await axios.put(`${API_URL}/villes/${editingItem.id}`, villeData, config)
        setSuccessMessage('✅ Ville modifiée avec succès')
      } else {
        await axios.post(`${API_URL}/villes`, villeData, config)
        setSuccessMessage('✅ Ville ajoutée avec succès')
      }
      setShowVilleModal(false)
      resetForms()
      loadVilles()
    } catch (error) { 
      console.error('Erreur:', error)
      setErrorMessage(error.response?.data?.message || 'Erreur lors de la sauvegarde')
    } finally { 
      setUploading(false) 
    }
  }

  const handleDeleteVille = async (id) => {
    if (window.confirm('⚠️ Supprimer cette ville ?\n\nSi cette ville a des stades, la suppression sera impossible.')) {
      try {
        const token = getToken()
        const response = await axios.delete(`${API_URL}/villes/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        setSuccessMessage(response.data || '✅ Ville supprimée avec succès')
        loadVilles()
      } catch (error) { 
        if (error.response?.status === 400) {
          setErrorMessage('❌ Impossible de supprimer cette ville car elle contient des stades')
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
    setVilleForm({ nom: '', pays: 'Maroc', latitude: '', longitude: '', description: '', imageUrl: '' })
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
    // 🔥 Pour l'aperçu, utiliser l'URL complète
    setImagePreview(getFullImageUrl(ville.imageUrl))
    setShowVilleModal(true)
  }

  const filteredVilles = villes.filter(ville =>
    searchQuery === '' || ville.nom?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalStadiums = stades.length

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-on-surface-variant">Loading cities...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-background">Host <span className="text-primary">Cities</span></h2>
          <p className="font-body text-stone-500 mt-2">Manage the urban epicenters of the 2030 Global Tournament.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">search</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cities..." 
              className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 w-64 text-sm focus:ring-0"
            />
          </div>
          <button onClick={() => { resetForms(); setShowVilleModal(true) }} className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-md shadow-lg font-semibold hover:opacity-90 transition-all">
            <span className="material-symbols-outlined">add_location</span>
            Add City
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {filteredVilles.length > 0 && (
          <div className="col-span-12 group relative overflow-hidden rounded-xl bg-surface-container-highest flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow">
            <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden relative">
              {/* 🔥 CORRECTION: Utiliser getFullImageUrl pour l'image principale */}
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src={getFullImageUrl(filteredVilles[0]?.imageUrl) || 'https://images.unsplash.com/photo-1579040045862-7e7d8d3a2b9c?w=800'} 
                alt={filteredVilles[0]?.nom} 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1579040045862-7e7d8d3a2b9c?w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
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
                </div>
                <p className="text-sm leading-relaxed text-stone-600">{filteredVilles[0]?.description || 'A vibrant host city for the 2030 tournament.'}</p>
              </div>
              <div className="flex gap-4 mt-8 pt-6 border-t border-outline-variant/10">
                <button onClick={() => openEditVille(filteredVilles[0])} className="flex-1 py-2 bg-surface-container-lowest text-on-surface font-semibold rounded-md border-b-2 border-outline-variant/30 hover:border-primary transition-colors text-sm">
                  Edit City
                </button>
                <button onClick={() => handleDeleteVille(filteredVilles[0].id)} className="px-4 py-2 text-error hover:bg-error-container/30 rounded-md transition-colors">
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="col-span-12 lg:col-span-4 bg-surface-container-low rounded-xl p-6 flex flex-col">
          <h4 className="font-headline font-bold text-lg mb-4">Geographic Distribution</h4>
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

        {filteredVilles.slice(1).map((ville) => (
          <div key={ville.id} className="col-span-12 md:col-span-6 lg:col-span-4 bg-surface-container-lowest rounded-xl p-8 shadow-sm hover:-translate-y-1 transition-transform border-b-4 border-transparent hover:border-primary">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline text-2xl font-bold">{ville.nom}</h3>
                <p className="text-xs text-stone-500 font-mono">{ville.latitude}°, {ville.longitude}°</p>
              </div>
            </div>
            {/* 🔥 ICI AUSSI: Pas d'image dans cette vue, seulement du texte */}
            <div className="space-y-4 mb-8">
              <p className="text-sm font-semibold">{stades.find(s => s.villeId === ville.id)?.nom || 'Venue TBD'}</p>
              <p className="text-sm text-stone-600 line-clamp-2">{ville.description || 'A host city for the 2030 tournament.'}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => openEditVille(ville)} className="flex-1 py-2 text-xs font-bold uppercase tracking-widest text-primary border border-primary/20 rounded hover:bg-primary hover:text-white transition-colors">
                Manage
              </button>
              <button onClick={() => handleDeleteVille(ville.id)} className="p-2 text-stone-400 hover:text-error transition-colors">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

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
                placeholder="City Name" 
                required 
                value={villeForm.nom} 
                onChange={(e) => setVilleForm({...villeForm, nom: e.target.value})} 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3" 
              />
              <input 
                type="text" 
                placeholder="Country" 
                required 
                value={villeForm.pays} 
                onChange={(e) => setVilleForm({...villeForm, pays: e.target.value})} 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3" 
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" 
                  step="any" 
                  placeholder="Latitude" 
                  value={villeForm.latitude} 
                  onChange={(e) => setVilleForm({...villeForm, latitude: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3" 
                />
                <input 
                  type="number" 
                  step="any" 
                  placeholder="Longitude" 
                  value={villeForm.longitude} 
                  onChange={(e) => setVilleForm({...villeForm, longitude: e.target.value})} 
                  className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3" 
                />
              </div>
              <textarea 
                placeholder="Description" 
                value={villeForm.description} 
                onChange={(e) => setVilleForm({...villeForm, description: e.target.value})} 
                rows="3" 
                className="w-full bg-surface-container-low border-2 border-white/10 focus:border-primary rounded-xl px-4 py-3" 
              />
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => { setShowVilleModal(false); resetForms() }} 
                  className="flex-1 px-6 py-3 border-2 border-white/20 text-on-surface-variant font-bold text-sm rounded-xl hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={uploading} 
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-bold text-sm rounded-xl shadow-lg transition-all"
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

export default VillesPage