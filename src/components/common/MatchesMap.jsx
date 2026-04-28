import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix pour les icônes Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const MatchesMap = ({ matches, onMatchSelect, height = "500px" }) => {
  const mapRef = useRef(null)

  const stadiumsCoordinates = {
    "Grand Stade de Casablanca": { lat: 33.5731, lng: -7.5898, city: "Casablanca", color: "#9e0418" },
    "Stade de Marrakech": { lat: 31.6295, lng: -7.9811, city: "Marrakech", color: "#9e0418" },
    "Stade Ibn Batouta": { lat: 35.7595, lng: -5.8340, city: "Tangier", color: "#9e0418" },
    "Stade Moulay Abdellah": { lat: 34.0209, lng: -6.8416, city: "Rabat", color: "#9e0418" },
    "Grand Stade d'Agadir": { lat: 30.4278, lng: -9.5981, city: "Agadir", color: "#9e0418" }
  }

  useEffect(() => {
    if (!mapRef.current) return

    const mapInstance = L.map(mapRef.current).setView([31.5, -7.5], 6)
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(mapInstance)

    // Ajouter les marqueurs pour chaque match
    matches.forEach(match => {
      const coords = stadiumsCoordinates[match.stadium]
      if (!coords) return

      const matchIcon = L.divIcon({
        className: 'match-marker',
        html: `
          <div class="relative group">
            <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg ring-4 ring-primary/30 animate-bounce">
              <span class="material-symbols-outlined text-white text-sm">sports_soccer</span>
            </div>
            <div class="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white px-2 py-0.5 rounded text-[10px] font-bold shadow-md whitespace-nowrap">
              ${match.team1} vs ${match.team2}
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
      })

      const marker = L.marker([coords.lat, coords.lng], { icon: matchIcon }).addTo(mapInstance)

      const popupContent = `
        <div class="p-4 min-w-[250px]">
          <div class="flex items-center justify-between mb-3">
            <span class="text-2xl">🏟️</span>
            <span class="text-xs font-bold px-2 py-1 bg-emerald-100 text-emerald-800 rounded-full">${match.status}</span>
          </div>
          <h3 class="font-bold text-lg mb-2">${match.team1} vs ${match.team2}</h3>
          <div class="space-y-2 text-sm">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">stadium</span>
              <span>${match.stadium}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">calendar_today</span>
              <span>${match.date}, 2030 • ${match.time}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">confirmation_number</span>
              <span>À partir de ${match.price} MAD</span>
            </div>
          </div>
          <button 
            onclick="window.selectMatch(${match.id})" 
            class="mt-3 w-full bg-primary text-white text-xs font-bold py-2 rounded-lg hover:bg-primary-container transition-colors"
          >
            Réserver des places
          </button>
        </div>
      `

      marker.bindPopup(popupContent, { maxWidth: 300, minWidth: 250 })
      marker.on('click', () => onMatchSelect?.(match))
    })

    return () => mapInstance.remove()
  }, [matches, onMatchSelect])

  useEffect(() => {
    window.selectMatch = (matchId) => {
      const match = matches.find(m => m.id === matchId)
      if (match && onMatchSelect) onMatchSelect(match)
    }
    return () => { delete window.selectMatch }
  }, [matches, onMatchSelect])

  return <div ref={mapRef} style={{ height, width: '100%', borderRadius: '0.75rem' }} className="rounded-xl overflow-hidden shadow-lg" />
}

export default MatchesMap