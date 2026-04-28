// src/pages/admin/Activites.jsx
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'

const Activites = () => {
  const { setErrorMessage, setSuccessMessage, API_URL } = useOutletContext()
  
  const [activites, setActivites] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  
  const [formData, setFormData] = useState({
    nom: '',
    ville: '',
    prix: '',
    imageUrl: '',
    galleryImages: [],
    emailContact: '',
    telephonePrestataire: '',
    nomPrestataire: '',
    description: ''
  })

  const [galleryInput, setGalleryInput] = useState('')
  const getToken = () => sessionStorage.getItem('token')

  // 🔥 CORRECTION IMPORTANTE: API_URL contient déjà /api/admin
  // Donc on utilise ${API_URL}/activites (PAS /admin/activites)
  const fetchActivites = async () => {
    try {
      // ✅ CORRECT: pas de /admin supplémentaire
      const response = await fetch(`${API_URL}/activites`, {
        headers: {
          'Authorization': `Bearer ${getToken()}`
        }
      })
      if (!response.ok) throw new Error('Erreur lors du chargement')
      const data = await response.json()
      setActivites(data)
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchActivites()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const resetForm = () => {
    setFormData({
      nom: '',
      ville: '',
      prix: '',
      imageUrl: '',
      galleryImages: [],
      emailContact: '',
      telephonePrestataire: '',
      nomPrestataire: '',
      description: ''
    })
    setGalleryInput('')
    setEditingId(null)
  }

  const handleEdit = (activite) => {
    setEditingId(activite.id)
    setFormData({
      nom: activite.nom,
      ville: activite.ville,
      prix: activite.prix,
      imageUrl: activite.imageUrl || '',
      galleryImages: activite.galleryImages || [],
      emailContact: activite.emailContact || '',
      telephonePrestataire: activite.telephonePrestataire || '',
      nomPrestataire: activite.nomPrestataire || '',
      description: activite.description || ''
    })
    setGalleryInput((activite.galleryImages || []).join(', '))
  }

  const addGalleryImage = () => {
    const newImageUrl = prompt("Entrez l'URL de l'image supplémentaire:")
    if (newImageUrl && newImageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        galleryImages: [...prev.galleryImages, newImageUrl.trim()]
      }))
      setGalleryInput(prev => prev ? `${prev}, ${newImageUrl.trim()}` : newImageUrl.trim())
    }
  }

  const removeGalleryImage = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, index) => index !== indexToRemove)
    }))
    const newInput = formData.galleryImages
      .filter((_, index) => index !== indexToRemove)
      .join(', ')
    setGalleryInput(newInput)
  }

  const handleGalleryInputChange = (e) => {
    const value = e.target.value
    setGalleryInput(value)
    const urls = value.split(',').map(url => url.trim()).filter(url => url !== '')
    setFormData(prev => ({ ...prev, galleryImages: urls }))
  }

  // ✅ CORRECTION pour handleSubmit aussi
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const url = editingId 
      ? `${API_URL}/activites/${editingId}`
      : `${API_URL}/activites`
    
    const method = editingId ? 'PUT' : 'POST'

    console.log('📡 Submit URL:', url)

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({
          ...formData,
          prix: parseFloat(formData.prix)
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Erreur réponse:', errorText)
        throw new Error(editingId ? 'Erreur lors de la modification' : 'Erreur lors de la création')
      }

      setSuccessMessage(editingId ? 'Activité modifiée avec succès' : 'Activité créée avec succès')
      resetForm()
      fetchActivites()
    } catch (error) {
      console.error('Erreur:', error)
      setErrorMessage(error.message)
    }
  }

  // ✅ CORRECTION pour handleDelete aussi
  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette activité ?')) return

    try {
      const response = await fetch(`${API_URL}/activites/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${getToken()}`
        }
      })

      if (!response.ok) throw new Error('Erreur lors de la suppression')

      setSuccessMessage('Activité supprimée avec succès')
      fetchActivites()
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      </div>
    )
  }

  const villes = ['Casablanca', 'Marrakech', 'Rabat', 'Tanger', 'Agadir', 'Fès']

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b-2 border-surface-container pb-6">
        <div>
          <p className="font-body text-tertiary text-sm font-semibold tracking-wider uppercase mb-2">Gestion</p>
          <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
            Activités Touristiques
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Liste des activités */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-headline text-2xl font-bold text-primary mb-4">Liste des Activités</h2>
          <div className="bg-surface-container-lowest rounded-xl p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-outline-variant/20">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-body text-sm font-semibold">
                    <th className="p-4 rounded-tl-lg">Activité</th>
                    <th className="p-4">Ville</th>
                    <th className="p-4">Prix</th>
                    <th className="p-4 text-right rounded-tr-lg">Actions</th>
                  </tr>
                </thead>
                <tbody className="font-body text-on-surface text-sm">
                  {activites.map((activite) => (
                    <tr key={activite.id} className="border-b border-surface-container-high hover:bg-surface-container transition-colors">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-3">
                          {activite.imageUrl && (
                            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                              <img 
                                src={activite.imageUrl} 
                                alt={activite.nom}
                                className="w-full h-full object-cover"
                                onError={(e) => e.target.style.display = 'none'}
                              />
                            </div>
                          )}
                          <div>
                            <span>{activite.nom}</span>
                            {activite.galleryImages && activite.galleryImages.length > 0 && (
                              <p className="text-xs text-on-surface-variant">
                                📸 +{activite.galleryImages.length} photos
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-fixed-dim text-on-secondary-fixed-variant">
                          {activite.ville}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-tertiary">{activite.prix} MAD</td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => handleEdit(activite)}
                          className="text-secondary hover:text-primary transition-colors p-1 mr-2"
                          title="Modifier"
                        >
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button 
                          onClick={() => handleDelete(activite.id)}
                          className="text-error hover:text-on-error-container transition-colors p-1"
                          title="Supprimer"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {activites.length === 0 && (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-on-surface-variant">
                        Aucune activité trouvée
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="lg:col-span-1">
          <div className="bg-surface-container-highest rounded-2xl p-6 shadow-sm sticky top-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">
                {editingId ? 'edit' : 'add_box'}
              </span>
              <h2 className="font-headline text-xl font-bold text-on-surface">
                {editingId ? 'Modifier l\'Activité' : 'Ajouter une Activité'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Nom */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Nom de l'activité</label>
                <input type="text" name="nom" value={formData.nom} onChange={handleChange} required className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2" placeholder="Ex: Safari en 4x4" />
              </div>

              {/* Ville */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Ville Hôte</label>
                <select name="ville" value={formData.ville} onChange={handleChange} required className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2">
                  <option value="" disabled>Sélectionner une ville</option>
                  {villes.map(ville => <option key={ville} value={ville}>{ville}</option>)}
                </select>
              </div>

              {/* Prix */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Prix (MAD)</label>
                <input type="number" name="prix" value={formData.prix} onChange={handleChange} required step="0.01" className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2" placeholder="0.00" />
              </div>

              {/* Image principale */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">📷 Image principale</label>
                <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2" placeholder="https://..." />
                {formData.imageUrl && <div className="mt-2 w-16 h-16 rounded-lg overflow-hidden border"><img src={formData.imageUrl} alt="Aperçu" className="w-full h-full object-cover" /></div>}
              </div>

              {/* Images supplémentaires */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block font-body text-sm font-semibold text-on-surface-variant">🖼️ Images supplémentaires</label>
                  <button type="button" onClick={addGalleryImage} className="text-xs bg-primary text-white px-3 py-1 rounded-full hover:bg-primary-container">+ Ajouter</button>
                </div>
                {formData.galleryImages.length > 0 && (
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {formData.galleryImages.map((img, index) => (
                        <div key={index} className="relative">
                          <div className="w-16 h-16 rounded-lg overflow-hidden border"><img src={img} className="w-full h-full object-cover" /></div>
                          <button type="button" onClick={() => removeGalleryImage(index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs">×</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <textarea value={galleryInput} onChange={handleGalleryInputChange} rows="2" className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2 text-sm" placeholder="https://image1.jpg, https://image2.jpg" />
              </div>

              {/* Email Contact */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Email de Contact</label>
                <input type="email" name="emailContact" value={formData.emailContact} onChange={handleChange} className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2" placeholder="contact@prestataire.com" />
              </div>

              {/* Téléphone Prestataire */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Téléphone Prestataire</label>
                <input type="tel" name="telephonePrestataire" value={formData.telephonePrestataire} onChange={handleChange} className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2" placeholder="+212 6xx xxx xxx" />
              </div>

              {/* Nom Prestataire */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Nom du Prestataire</label>
                <input type="text" name="nomPrestataire" value={formData.nomPrestataire} onChange={handleChange} className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2" placeholder="Nom du prestataire" />
              </div>

              {/* Description */}
              <div>
                <label className="block font-body text-sm font-semibold text-on-surface-variant mb-1">Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-2 resize-none" placeholder="Description détaillée..." />
              </div>

              {/* Actions */}
              <div className="pt-4 flex gap-3">
                {editingId && <button type="button" onClick={resetForm} className="flex-1 bg-surface-container-high py-3 rounded-lg font-bold">Annuler</button>}
                <button type="submit" className={`${editingId ? 'flex-1' : 'w-full'} bg-primary text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2`}>
                  {editingId ? 'Mettre à jour' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Activites