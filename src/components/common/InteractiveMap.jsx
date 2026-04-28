import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css'

// Fix pour les icônes Leaflet par défaut
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const InteractiveMap = ({ cities, onCitySelect, height = "400px" }) => {
  const mapRef = useRef(null)
  const [map, setMap] = useState(null)

  // Coordonnées des villes marocaines
  const citiesCoordinates = {
    Casablanca: { lat: 33.5731, lng: -7.5898, population: 3359000, stadium: "Grand Stade", capacity: 115000 },
    Marrakech: { lat: 31.6295, lng: -7.9811, population: 928850, stadium: "Stade de Marrakech", capacity: 45000 },
    Tangier: { lat: 35.7595, lng: -5.8340, population: 947952, stadium: "Stade Ibn Batouta", capacity: 65000 },
    Rabat: { lat: 34.0209, lng: -6.8416, population: 577827, stadium: "Stade Moulay Abdellah", capacity: 53000 },
    Agadir: { lat: 30.4278, lng: -9.5981, population: 421844, stadium: "Grand Stade d'Agadir", capacity: 45000 },
    Fes: { lat: 34.0333, lng: -5.0000, population: 1112072, stadium: "Stade de Fes", capacity: 45000 }
  }

  useEffect(() => {
    // Initialiser la carte
    if (!mapRef.current) return

    const mapInstance = L.map(mapRef.current).setView([31.5, -7.5], 6)
    
    // Ajouter le fond de carte (OpenStreetMap)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
      minZoom: 5
    }).addTo(mapInstance)

    // Icône personnalisée pour les stades
    const stadiumIcon = L.divIcon({
      className: 'custom-stadium-icon',
      html: `<div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg ring-4 ring-primary/20 animate-pulse">
              <span class="material-symbols-outlined text-white text-sm">stadium</span>
            </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    })

    // Icône pour les villes
    const cityIcon = L.divIcon({
      className: 'custom-city-icon',
      html: `<div class="w-6 h-6 bg-secondary rounded-full flex items-center justify-center shadow-md ring-2 ring-secondary/30">
              <span class="material-symbols-outlined text-white text-xs">location_city</span>
            </div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 24],
      popupAnchor: [0, -24]
    })

    // Ajouter les marqueurs pour chaque ville
    Object.entries(citiesCoordinates).forEach(([city, coords]) => {
      const isHostCity = cities?.some(c => c.name === city)
      const marker = L.marker([coords.lat, coords.lng], {
        icon: isHostCity ? stadiumIcon : cityIcon
      }).addTo(mapInstance)

      // Contenu du popup
      const popupContent = `
        <div class="p-3 min-w-[200px]">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-xl">${getFlagEmoji(city)}</span>
            <h3 class="font-bold text-lg text-primary">${city}</h3>
          </div>
          <div class="space-y-2 text-sm">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">stadium</span>
              <span class="font-semibold">${coords.stadium}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">groups</span>
              <span>Capacité: ${coords.capacity.toLocaleString()} places</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">population</span>
              <span>Population: ${coords.population.toLocaleString()}</span>
            </div>
          </div>
          <button 
            onclick="window.selectCity('${city}')" 
            class="mt-3 w-full bg-primary text-white text-xs font-bold py-2 rounded-lg hover:bg-primary-container transition-colors"
          >
            Voir les matches
          </button>
        </div>
      `

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        minWidth: 200,
        className: 'custom-popup'
      })

      marker.on('click', () => {
        if (onCitySelect) onCitySelect(city)
      })
    })

    // Ajouter une ligne de connexion entre les villes (route du tournoi)
    const routeCoordinates = [
      [33.5731, -7.5898], // Casablanca
      [34.0209, -6.8416], // Rabat
      [35.7595, -5.8340], // Tangier
      [34.0333, -5.0000], // Fes
      [31.6295, -7.9811], // Marrakech
      [30.4278, -9.5981]  // Agadir
    ]

    const routeLine = L.polyline(routeCoordinates, {
      color: '#9e0418',
      weight: 3,
      opacity: 0.6,
      dashArray: '10, 10',
      lineCap: 'round'
    }).addTo(mapInstance)

    // Ajouter un effet de gradient sur la ligne
    routeLine.on('add', () => {
      const path = routeLine.getElement()
      if (path) {
        path.style.strokeDasharray = '10, 10'
        path.style.animation = 'dash 20s linear infinite'
      }
    })

    setMap(mapInstance)

    // Nettoyer à la destruction
    return () => {
      if (mapInstance) {
        mapInstance.remove()
      }
    }
  }, [cities, onCitySelect])

  // Fonction helper pour les emojis
  const getFlagEmoji = (city) => {
    const flags = {
      Casablanca: '🕌',
      Marrakech: '🌴',
      Tangier: '⛵',
      Rabat: '🏛️',
      Agadir: '🏖️',
      Fes: '🏺'
    }
    return flags[city] || '📍'
  }

  // Exposer la fonction selectCity globalement pour les popups
  useEffect(() => {
    window.selectCity = (city) => {
      if (onCitySelect) onCitySelect(city)
      // Optionnel: fermer le popup après sélection
      setTimeout(() => {
        const popup = document.querySelector('.leaflet-popup')
        if (popup) popup.style.display = 'none'
      }, 100)
    }

    return () => {
      delete window.selectCity
    }
  }, [onCitySelect])

  return (
    <div className="relative">
      <div 
        ref={mapRef} 
        style={{ height, width: '100%', borderRadius: '0.75rem', zIndex: 1 }}
        className="rounded-xl overflow-hidden shadow-lg border border-outline-variant/20"
      />
      
      {/* Légende de la carte */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md z-[1000] text-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-primary rounded-full ring-2 ring-primary/30"></div>
            <span>Ville hôte (Stade)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span>Autre ville</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-primary/60 border-t-2 border-dashed border-primary"></div>
            <span>Route du tournoi</span>
          </div>
        </div>
      </div>

      {/* Styles supplémentaires */}
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
        .custom-popup .leaflet-popup-content-wrapper {
          background: white;
          border-radius: 0.75rem;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
        }
        .custom-popup .leaflet-popup-tip {
          background: white;
        }
      `}</style>
    </div>
  )
}

export default InteractiveMap