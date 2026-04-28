// src/pages/BookingPage.jsx
import { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom'

const BookingPage = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [activite, setActivite] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  
  const bookingState = location.state || {}
  
  const [formData, setFormData] = useState({
    nomComplet: '',
    email: '',
    telephone: '',
    dateReservation: bookingState.date || '',
    heure: bookingState.time || '09:00',
    adultes: bookingState.adultes || 1,
    enfants: bookingState.enfants || 0,
    prixTotal: bookingState.prixTotal || 0
  })

  const API_URL = 'http://localhost:8080/api'

  const getToken = () => sessionStorage.getItem('token')

  // Vérifier si l'utilisateur est connecté
  useEffect(() => {
    const token = getToken()
    if (!token) {
      navigate('/login', { state: { from: `/activity/${id}`, bookingData: bookingState } })
    }
  }, [id, navigate, bookingState])

  useEffect(() => {
    const fetchActivite = async () => {
      try {
        const response = await fetch(`${API_URL}/activites/${id}`)
        if (!response.ok) throw new Error('Erreur')
        const data = await response.json()
        setActivite(data)
      } catch (error) {
        console.error('Erreur:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchActivite()
  }, [id])

  // 🔥 RECALCULER LE PRIX TOTAL À CHAQUE FOIS QUE ADULTES, ENFANTS OU ACTIVITE CHANGE
  useEffect(() => {
    if (activite) {
      const prixAdulte = formData.adultes * activite.prix
      const prixEnfant = formData.enfants * (activite.prix * 0.5)
      const total = prixAdulte + prixEnfant
      setFormData(prev => ({ ...prev, prixTotal: total }))
    }
  }, [formData.adultes, formData.enfants, activite])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const updateAdultes = (delta) => {
    setFormData(prev => ({ ...prev, adultes: Math.max(1, prev.adultes + delta) }))
  }

  const updateEnfants = (delta) => {
    setFormData(prev => ({ ...prev, enfants: Math.max(0, prev.enfants + delta) }))
  }

  const formatPhoneForWhatsApp = (phone) => {
    let clean = phone.replace(/\D/g, '')
    if (clean.startsWith('0')) {
      clean = '212' + clean.substring(1)
    }
    return clean
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    const token = getToken()
    if (!token) {
      navigate('/login', { state: { from: `/activity/${id}`, bookingData: formData } })
      return
    }

    try {
      const response = await fetch(`${API_URL}/reservations`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          activiteId: parseInt(id),
          ...formData
        })
      })

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error('Session expirée. Veuillez vous reconnecter.')
        }
        throw new Error('Erreur lors de la réservation')
      }

      const result = await response.json()

      if (result.success) {
        // Envoyer WhatsApp au prestataire
        const prestatairePhone = formatPhoneForWhatsApp(result.prestataireTelephone || activite?.telephonePrestataire)
        
        const message = encodeURIComponent(
          `🏜️ *NOUVELLE RÉSERVATION* 🏜️\n\n` +
          `*Activité:* ${activite?.nom}\n` +
          `*Client:* ${formData.nomComplet}\n` +
          `*Email:* ${formData.email}\n` +
          `*Téléphone:* ${formData.telephone}\n` +
          `*Date:* ${formData.dateReservation}\n` +
          `*Horaire:* ${formData.heure}\n` +
          `*Adultes:* ${formData.adultes}\n` +
          `*Enfants:* ${formData.enfants}\n` +
          `*Total:* ${formData.prixTotal} DH\n\n` +
          `Merci de contacter le client pour confirmer la réservation.`
        )
        
        window.open(`https://wa.me/${prestatairePhone}?text=${message}`, '_blank')
        
        alert(`✅ Réservation confirmée !\n\nUn message WhatsApp a été envoyé au prestataire.\nVous recevrez une confirmation sous 24h.`)
        navigate('/activities')
      } else {
        alert('Erreur lors de la réservation. Veuillez réessayer.')
      }
    } catch (error) {
      console.error('Erreur:', error)
      alert(error.message || 'Erreur lors de la réservation.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="bg-background min-h-screen">
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl px-6 py-4 flex justify-between items-center">
        <Link to={`/activity/${id}`} className="text-primary hover:bg-surface-container-low rounded-lg p-2">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <div className="text-xl font-black text-primary">The Atlas Horizon</div>
        <div className="w-10"></div>
      </header>

      <main className="pt-24 pb-32 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Finaliser votre réservation</h1>
              <p className="text-on-surface-variant">{activite?.nom} - {activite?.ville}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Date & Time */}
              <section className="bg-surface-container-low rounded-xl p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">calendar_month</span>
                  Date & Horaire
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider">Date</label>
                    <input
                      type="date"
                      name="dateReservation"
                      value={formData.dateReservation}
                      onChange={handleChange}
                      required
                      className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider">Horaire</label>
                    <select
                      name="heure"
                      value={formData.heure}
                      onChange={handleChange}
                      className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3"
                    >
                      <option value="09:00">09:00</option>
                      <option value="14:00">14:00</option>
                      <option value="16:30">16:30</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Participants */}
              <section className="bg-surface-container-low rounded-xl p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">group</span>
                  Participants
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Adultes</p>
                      <p className="text-xs text-on-surface-variant">13+ ans</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        type="button" 
                        onClick={() => updateAdultes(-1)} 
                        className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold">{formData.adultes}</span>
                      <button 
                        type="button" 
                        onClick={() => updateAdultes(1)} 
                        className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-container transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Enfants</p>
                      <p className="text-xs text-on-surface-variant">6-12 ans (50%)</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        type="button" 
                        onClick={() => updateEnfants(-1)} 
                        className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold">{formData.enfants}</span>
                      <button 
                        type="button" 
                        onClick={() => updateEnfants(1)} 
                        className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-container transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Contact */}
              <section className="bg-surface-container-low rounded-xl p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">contact_mail</span>
                  Vos coordonnées
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="nomComplet"
                    placeholder="Nom complet"
                    value={formData.nomComplet}
                    onChange={handleChange}
                    required
                    className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3"
                  />
                  <input
                    type="tel"
                    name="telephone"
                    placeholder="Téléphone WhatsApp"
                    value={formData.telephone}
                    onChange={handleChange}
                    required
                    className="w-full bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3"
                  />
                </div>
              </section>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary-container transition-all"
              >
                {submitting ? 'Traitement...' : 'Confirmer la réservation'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-surface-container-highest rounded-xl overflow-hidden">
              <img src={activite?.imageUrl} alt={activite?.nom} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-bold mb-1">{activite?.nom}</h3>
                <p className="text-sm text-on-surface-variant mb-4">{activite?.ville}</p>
                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span>Date</span>
                    <span className="font-semibold">{formData.dateReservation || 'À sélectionner'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Horaire</span>
                    <span className="font-semibold">{formData.heure}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>{formData.adultes} x {activite?.prix} DH</span>
                    <span>{formData.adultes * (activite?.prix || 0)} DH</span>
                  </div>
                  {formData.enfants > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>{formData.enfants} x {(activite?.prix || 0) * 0.5} DH</span>
                      <span>{formData.enfants * (activite?.prix || 0) * 0.5} DH</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 pt-4 border-t flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formData.prixTotal} DH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default BookingPage