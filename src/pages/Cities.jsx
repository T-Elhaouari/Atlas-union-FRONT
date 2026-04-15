import { cities } from '../data/mockData'
import CityCard from '../components/common/CityCard'

const Cities = () => {
  return (
    <div className="py-24 px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div className="space-y-4">
          <h2 className="text-primary uppercase tracking-[0.2em] font-bold text-sm">The Experience</h2>
          <h3 className="text-5xl font-black font-headline text-on-surface tracking-tighter">Our Host Cities</h3>
        </div>
        <div className="hidden md:block w-1/3 text-on-surface-variant text-sm font-light leading-relaxed">
          Six gateways to the Sahara and the sea. Each city offers a unique blend of heritage architecture and world-class football infrastructure.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cities.map((city, index) => (
          <CityCard key={city.id} city={city} index={index} />
        ))}
      </div>
    </div>
  )
}

export default Cities