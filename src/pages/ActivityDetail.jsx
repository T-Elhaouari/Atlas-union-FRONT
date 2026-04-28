// src/pages/ActivityDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'

const ActivityDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [activite, setActivite] = useState(null)
    const [loading, setLoading] = useState(true)
    const [selectedDate, setSelectedDate] = useState('')
    const [selectedTime, setSelectedTime] = useState('09:00')
    const [adultes, setAdultes] = useState(1)
    const [enfants, setEnfants] = useState(0)
    const [selectedImageIndex, setSelectedImageIndex] = useState(0)

    const API_URL = 'http://localhost:8080/api'

    useEffect(() => {
        const fetchActivite = async () => {
            try {
                const response = await fetch(`${API_URL}/activites/${id}`)
                if (!response.ok) throw new Error('Erreur lors du chargement')
                const data = await response.json()
                console.log('📸 Données reçues:', {
                    imageUrl: data.imageUrl,
                    galleryImages: data.galleryImages,
                    toutesLesImages: [data.imageUrl, ...(data.galleryImages || [])]
                })
                setActivite(data)
                setSelectedImageIndex(0)
            } catch (error) {
                console.error('Erreur:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchActivite()
    }, [id])

    const getTodayDate = () => {
        const today = new Date()
        return today.toISOString().split('T')[0]
    }

    const calculateTotal = () => {
        if (!activite) return 0
        const adultTotal = adultes * activite.prix
        const childTotal = enfants * (activite.prix * 0.5)
        return adultTotal + childTotal
    }

    const handleReserveClick = () => {
        const token = sessionStorage.getItem('token')
        if (!token) {
            navigate('/login', {
                state: {
                    from: `/activity/${id}`,
                    bookingData: {
                        date: selectedDate,
                        time: selectedTime,
                        adultes,
                        enfants,
                        prixTotal: calculateTotal()
                    }
                }
            })
        } else {
            navigate(`/activity/${id}/book`, {
                state: {
                    date: selectedDate,
                    time: selectedTime,
                    adultes,
                    enfants,
                    prixTotal: calculateTotal()
                }
            })
        }
    }

    const getAllImages = () => {
        const images = []
        
        if (activite?.imageUrl && activite.imageUrl.trim() !== '') {
            images.push(activite.imageUrl)
        }
        
        if (activite?.galleryImages && Array.isArray(activite.galleryImages) && activite.galleryImages.length > 0) {
            const validGalleryImages = activite.galleryImages.filter(img => img && img.trim() !== '')
            images.push(...validGalleryImages)
        }
        
        console.log('🖼️ Images chargées:', images.length, images)
        return images
    }

    const allImages = getAllImages()

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            </div>
        )
    }

    if (!activite) {
        return (
            <div className="text-center py-20">
                <p>Activité non trouvée</p>
                <Link to="/activities" className="text-primary">Retour aux activités</Link>
            </div>
        )
    }

    return (
        <div className="bg-background text-on-background font-body antialiased min-h-screen">
            <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl px-6 py-4 flex justify-between items-center max-w-full mx-auto">
                <Link to="/activities" className="text-primary hover:bg-surface-container-low rounded-lg p-2 transition-all">
                    <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <div className="text-xl font-black text-primary font-display italic uppercase">The Atlas Horizon</div>
                <div className="w-10"></div>
            </header>

            <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
                {allImages.length > 0 ? (
                    allImages.length > 1 ? (
                        <div className="mb-12">
                            <div className="rounded-xl overflow-hidden h-[400px] md:h-[500px] mb-4 bg-surface-container-low flex items-center justify-center">
                                <img
                                    src={allImages[selectedImageIndex]}
                                    alt={`${activite.nom} - ${selectedImageIndex + 1}`}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                        console.error('Erreur chargement image:', allImages[selectedImageIndex])
                                        e.target.src = 'https://via.placeholder.com/800x600?text=Image+non+disponible'
                                    }}
                                />
                            </div>

                            <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                                {allImages.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImageIndex(idx)}
                                        className={`rounded-lg overflow-hidden h-20 md:h-24 transition-all bg-surface-container-low ${
                                            selectedImageIndex === idx
                                                ? 'ring-2 ring-primary ring-offset-2'
                                                : 'opacity-70 hover:opacity-100'
                                        }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`${activite.nom} - ${idx + 1}`}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/150x150?text=Image'
                                            }}
                                        />
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-center gap-1 mt-4">
                                {allImages.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImageIndex(idx)}
                                        className={`h-1.5 rounded-full transition-all ${
                                            selectedImageIndex === idx
                                                ? 'w-6 bg-primary'
                                                : 'w-1.5 bg-outline-variant'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="mb-12">
                            <div className="rounded-xl overflow-hidden h-[400px] md:h-[500px] bg-surface-container-low flex items-center justify-center">
                                <img
                                    src={allImages[0]}
                                    alt={activite.nom}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/800x600?text=Image+principale'
                                    }}
                                />
                            </div>
                        </div>
                    )
                ) : (
                    <div className="mb-12 bg-surface-container-high rounded-xl h-[400px] md:h-[500px] flex items-center justify-center">
                        <div className="text-center">
                            <span className="material-symbols-outlined text-6xl text-outline">image_not_supported</span>
                            <p className="mt-2 text-on-surface-variant">Aucune image disponible</p>
                        </div>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="flex-1 lg:max-w-3xl">
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="bg-secondary-fixed-dim text-on-secondary-container px-3 py-1 rounded-full text-sm font-semibold">
                                    {activite.ville}
                                </span>
                            </div>
                            <h1 className="font-headline text-4xl md:text-5xl font-extrabold mb-4">{activite.nom}</h1>
                            <div className="flex items-center gap-6 text-on-surface-variant text-sm pb-6">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">schedule</span>
                                    <span>Durée: 3h</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-tertiary">star</span>
                                    <span>4.8 (124 avis)</span>
                                </div>
                            </div>
                        </div>

                        <div className="mb-12">
                            <h2 className="font-headline text-2xl font-bold mb-4">Description</h2>
                            <p className="text-on-surface-variant leading-relaxed">
                                {activite.description || 'Aucune description disponible.'}
                            </p>
                        </div>

                        {activite.nomPrestataire && (
                            <div className="bg-surface-container-low rounded-xl p-6 mb-8">
                                <h3 className="font-headline text-xl font-bold mb-4">Prestataire</h3>
                                <p className="font-semibold">{activite.nomPrestataire}</p>
                                {activite.emailContact && <p className="text-sm text-on-surface-variant">{activite.emailContact}</p>}
                            </div>
                        )}
                    </div>

                    <div className="w-full lg:w-[400px]">
                        <div className="sticky top-24 bg-surface-container-lowest rounded-xl p-6 shadow-lg">
                            <div className="flex justify-between items-end mb-6 pb-4 border-b">
                                <div>
                                    <span className="text-sm block mb-1">À partir de</span>
                                    <div className="text-3xl font-extrabold flex items-baseline gap-1">
                                        {activite.prix} <span className="text-lg">DH</span>
                                    </div>
                                </div>
                                <span className="text-sm">par personne</span>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-semibold block mb-2">Date</label>
                                    <input
                                        type="date"
                                        min={getTodayDate()}
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3 px-4"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold block mb-2">Horaire</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['09:00', '14:00', '16:30'].map(time => (
                                            <button
                                                key={time}
                                                onClick={() => setSelectedTime(time)}
                                                className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                                                    selectedTime === time
                                                        ? 'bg-primary text-white'
                                                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                                                }`}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold block mb-2">Adultes (13+ ans)</label>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setAdultes(Math.max(1, adultes - 1))}
                                            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container transition-colors"
                                        >
                                            -
                                        </button>
                                        <span className="w-8 text-center font-semibold">{adultes}</span>
                                        <button
                                            onClick={() => setAdultes(adultes + 1)}
                                            className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-container transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold block mb-2">Enfants (6-12 ans)</label>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setEnfants(Math.max(0, enfants - 1))}
                                            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container transition-colors"
                                        >
                                            -
                                        </button>
                                        <span className="w-8 text-center font-semibold">{enfants}</span>
                                        <button
                                            onClick={() => setEnfants(enfants + 1)}
                                            className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-container transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="pt-4 border-t">
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span className="text-primary">{calculateTotal()} DH</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleReserveClick}
                                    disabled={!selectedDate}
                                    className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                                        selectedDate
                                            ? 'bg-primary text-white hover:bg-primary-container'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}
                                >
                                    Réserver maintenant
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default ActivityDetail