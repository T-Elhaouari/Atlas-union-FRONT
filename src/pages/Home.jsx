import { useState, useEffect } from 'react'
import CityCard from '../components/common/CityCard'
import Countdown from '../components/common/Countdown'
import { cities } from '../data/mockData'

const Home = () => {
  const [days, setDays] = useState(2342)
  const [hours, setHours] = useState(14)
  const [minutes, setMinutes] = useState(22)
  const [seconds, setSeconds] = useState(9)

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev > 0) return prev - 1
        setMinutes(prevMin => {
          if (prevMin > 0) return prevMin - 1
          setHours(prevHour => {
            if (prevHour > 0) return prevHour - 1
            return 23
          })
          return 59
        })
        return 59
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[921px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuARZjLVSM8ALFfHPatHaQhjgE40MHC513kiCzMavfZxuqL6b6yUeKuTiBh3YzGnTFk-5Jl11WUAW_a0XQ6q5LhzYF-87dp6KLA2652eLP2sVdLbusksCFV8SWMsKL34EhtlvrrkIAgwz8_HG7U34sc34uHzU1kkddHYyWlEgLlG2h4uE2uZkii2k79sCKHo8h33YUc1uzbZhj66xc-EQT69Hney-kz8Rzl5WkKJ3wLGPuswpWQ8-60aoHRhg7Jn5WEQ2YXXzPbFjIre"
            alt="Ultra-modern architectural football stadium in Casablanca"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-on-background/80 to-transparent"></div>
          <div className="absolute inset-0 zellige-pattern opacity-30"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="space-y-8">
            <h1 className="text-6xl md:text-8xl font-black font-headline text-white leading-none tracking-tighter uppercase">
              The World <br/><span className="text-tertiary">Meets the Atlas</span>
            </h1>
            <p className="text-xl text-surface-container max-w-lg font-light leading-relaxed">
              Experience the first-ever artisan World Cup. A symphony of modern football and ancient Moroccan hospitality.
            </p>
            <div className="flex gap-4">
              <button className="bg-gradient-to-r from-primary to-primary-container text-white px-10 py-5 rounded-md font-bold tracking-widest text-sm shadow-xl hover:scale-105 transition-transform">
                GET TICKETS
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-md font-bold tracking-widest text-sm hover:bg-white hover:text-primary transition-colors">
                VIEW MATCHES
              </button>
            </div>
          </div>

          {/* Countdown Timer - Style identique au HTML */}
          <div className="bg-surface-container-highest/90 backdrop-blur-xl p-10 rounded-xl shadow-2xl space-y-6 lg:ml-auto max-w-md w-full">
            <h3 className="text-primary font-headline font-bold text-center tracking-widest uppercase text-sm">
              Kickoff Countdown
            </h3>
            <div className="grid grid-cols-4 gap-4 text-center">
              <div>
                <span className="block text-4xl font-black text-on-surface">{days.toLocaleString()}</span>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Days</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-on-surface">{hours}</span>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Hrs</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-on-surface">{minutes}</span>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Min</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-on-surface">{seconds}</span>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Sec</span>
              </div>
            </div>
            <div className="h-[2px] bg-outline-variant/30"></div>
            <p className="text-xs text-center text-on-surface-variant font-medium">
              Opening Match: Casablanca Grand Stade
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Banner - Identique au HTML */}
      <section className="bg-secondary-container/10 py-6 overflow-hidden relative border-y border-outline-variant/10">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex items-center space-x-12 px-12">
            <span className="flex items-center gap-2 text-secondary font-bold font-headline uppercase tracking-widest text-xs">
              <span className="material-symbols-outlined text-sm">campaign</span> Volunteer Registration Now Open
            </span>
            <span className="text-stone-300">/</span>
            <span className="flex items-center gap-2 text-secondary font-bold font-headline uppercase tracking-widest text-xs">
              <span className="material-symbols-outlined text-sm">local_activity</span> Pre-sale for Morocco Residents Starts Dec 1st
            </span>
            <span className="text-stone-300">/</span>
            <span className="flex items-center gap-2 text-secondary font-bold font-headline uppercase tracking-widest text-xs">
              <span className="material-symbols-outlined text-sm">hotel</span> Official Fan Villages Now Booking
            </span>
            <span className="text-stone-300">/</span>
            <span className="flex items-center gap-2 text-secondary font-bold font-headline uppercase tracking-widest text-xs">
              <span className="material-symbols-outlined text-sm">flight</span> Royal Air Maroc Direct Flight Packages
            </span>
          </div>
        </div>
      </section>

      {/* Host Cities Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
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
      </section>

      {/* CTA Section (Login/Signup) - Identique au HTML */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="container mx-auto px-8 relative">
          <div className="bg-primary-container rounded-2xl p-12 lg:p-20 flex flex-col lg:flex-row items-center justify-between relative overflow-hidden">
            <div className="absolute inset-0 zellige-pattern opacity-10"></div>
            <div className="relative z-10 max-w-xl text-center lg:text-left mb-10 lg:mb-0">
              <h2 className="text-4xl lg:text-6xl font-black font-headline text-white mb-6">Join the <br/>Modern Artisan Era</h2>
              <p className="text-white/80 text-lg">Create an Atlas Account to access priority tickets, travel concierge services, and exclusive match updates.</p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-6">
              <button className="bg-white text-primary px-12 py-5 rounded-md font-bold tracking-[0.2em] text-sm hover:bg-surface-container-lowest transition-colors">
                SIGN UP
              </button>
              <button className="bg-transparent border-2 border-white text-white px-12 py-5 rounded-md font-bold tracking-[0.2em] text-sm hover:bg-white/10 transition-colors">
                LOG IN
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot Widget - Identique au HTML */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <button className="w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group">
          <span className="material-symbols-outlined text-3xl group-hover:hidden">chat</span>
          <span className="material-symbols-outlined text-3xl hidden group-hover:block">smart_toy</span>
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-tertiary rounded-full border-2 border-surface text-[10px] font-bold text-on-tertiary flex items-center justify-center">1</span>
        </button>
      </div>
    </>
  )
}

export default Home