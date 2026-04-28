const CityCard = ({ city, index }) => {
  const marginClasses = [
    "", // Casablanca
    "mt-12 md:mt-0", // Marrakech
    "mt-12 lg:mt-0", // Tangier
    "", // Rabat
    "mt-12", // Agadir
    "mt-12", // Fes
  ]

  return (
    <div className={`group relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-highest ${marginClasses[index]}`}>
      <img 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        src={city.image}
        alt={city.name}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="absolute bottom-0 p-8 w-full">
        <p className="text-tertiary font-bold tracking-widest text-[10px] uppercase mb-2">{city.title}</p>
        <h4 className="text-white text-3xl font-bold font-headline">{city.name}</h4>
        <div className="mt-4 h-0 group-hover:h-12 transition-all duration-300 overflow-hidden">
          <p className="text-white/80 text-xs leading-relaxed">{city.description}</p>
        </div>
      </div>
    </div>
  )
}

export default CityCard