import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/cities', label: 'Cities' },
    { path: '/matches', label: 'Matches' },
    { path: '/my-trip', label: 'My Trip' },
    { path: '/culinary', label: 'Culinary' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm flex justify-between items-center px-8 h-20 max-w-full">
      <Link to="/" className="text-2xl font-black text-red-900 tracking-tighter font-headline">
        The Atlas Horizon
      </Link>
      <div className="hidden md:flex space-x-10 items-center">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`font-headline font-bold text-sm tracking-tight transition-colors ${
              location.pathname === item.path
                ? 'text-red-800 border-b-2 border-red-800 pb-1'
                : 'text-stone-600 hover:text-red-700'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center space-x-4">
        <Link 
          to="/login"
          className="px-4 py-2 text-sm font-bold text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-all"
        >
          Login
        </Link>
        <Link 
          to="/signup"
          className="px-4 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary-container transition-all shadow-md"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

const AgadirPage = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col font-body">
      <Navbar />

      <main className="max-w-[1440px] mx-auto w-full pt-20">
        {/* Hero Section */}
        <section className="relative w-full h-[614px] md:h-[819px] flex items-end pb-12 px-6 md:px-16 overflow-hidden">
          <img 
            alt="Agadir coastline" 
            className="absolute inset-0 w-full h-full object-cover object-center" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAigYasVZYcb5_vRskDk_8ky22nEqaj9o1PY3TMwaOPudamQReQrysmjsW1ZSO8LfveCYLRSjKPACEF7a4FN681H8zQWbdMnsFrStzAFVhfEXI2fhragSPMywhSeBnnDJAufs8oYp1OnWbw8FyPpytCN-anu4SmTT4KZHhiFSuPD2kkBRx3zK5Q8iz_iZVWXrv7r_ZmlUiSN6K-g8d86UtpmgfDUManjl2Ra-HVEFGP3QV37UHBufjyW3XkWRmNkhjwlpT6PcwWZQOG"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/20 to-transparent"></div>
          <div className="relative z-10 max-w-4xl">
            <h1 className="text-surface font-display text-6xl md:text-8xl font-bold tracking-tight mb-4 drop-shadow-lg">
              Agadir
            </h1>
            <p className="text-surface-variant font-body text-xl md:text-2xl font-light max-w-2xl drop-shadow-md">
              The Radiant Coastal Pearl of the South
            </p>
          </div>
        </section>

        {/* Content Canvas */}
        <div className="px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left Column: Description & Key Info */}
          <div className="md:col-span-5 flex flex-col space-y-10">
            <div className="bg-surface-container-low p-8 rounded-xl shadow-[0_32px_48px_rgba(34,26,15,0.06)]">
              <p className="font-body text-on-surface leading-relaxed text-lg">
                Rebuilt entirely after the devastating 1960 earthquake, Agadir stands today as a modern coastal metropolis. It sheds the traditional medina layout for sweeping boulevards, contemporary architecture, and a magnificent 10-kilometer beachfront. Known for its 300 days of sunshine a year, it is the premier destination for sun-seekers and surfers.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-highest p-6 rounded-xl flex flex-col items-center justify-center text-center shadow-sm">
                <span className="material-symbols-outlined text-primary text-4xl mb-3" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
                <h3 className="font-headline font-bold text-xl text-on-surface">0.5M</h3>
                <p className="font-body text-xs text-on-surface-variant uppercase tracking-wider mt-1">Population</p>
              </div>
              <div className="bg-surface-container-highest p-6 rounded-xl flex flex-col items-center justify-center text-center shadow-sm">
                <span className="material-symbols-outlined text-tertiary text-4xl mb-3" style={{ fontVariationSettings: "'FILL' 1" }}>water_lux</span>
                <h3 className="font-headline font-bold text-xl text-on-surface">Sun & Surf</h3>
                <p className="font-body text-xs text-on-surface-variant uppercase tracking-wider mt-1">Famous For</p>
              </div>
            </div>
          </div>

          {/* Right Column: Landmarks */}
          <div className="md:col-span-7">
            <h2 className="font-headline font-bold text-3xl text-on-surface mb-8">Iconic Landmarks</h2>
            <div className="flex flex-col space-y-8">
              <div className="group relative rounded-xl overflow-hidden h-64 shadow-[0_32px_48px_rgba(34,26,15,0.06)] flex items-end">
                <img alt="Marina d'Agadir" className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7SWkP9N5ojsbuOlcnjGv2VNtMv3GDuUNT1mSBnjcdOnWd1zmeAe6Oo5Ih1Hdz3bco8qTqQNjfmD0-eaCMX4f_97fIFx386KPht0BU_q4HVtGWKd0vv91XXUqVXfXUHBoQBygPy47bycDcBEtx-C8Sq8Wzj5sIWfDDhE-sDoNpaXBX-qE62Nc014aNxAbTastZz7DRZPXJePyCg93qZDfKAT3qsKZ4VeskvrpqVADxguNpzTOiaXo7wO5trGIehr-gJL2v4yweYax3"/>
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>
                <div className="relative z-10 p-6">
                  <h3 className="font-headline font-semibold text-surface text-xl mb-2">Marina d'Agadir</h3>
                  <p className="font-body text-sm text-surface-variant max-w-md">A sophisticated waterfront complex blending high-end boutiques, luxury yachts, and oceanfront dining.</p>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-64 shadow-[0_32px_48px_rgba(34,26,15,0.06)] flex items-end">
                <img alt="Souk El Had" className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxVROKAtp1D1R4UUrA6b9Jb9FZWiwjuS9d43wAVpFyWSOW-vF3jyRvy_2bFMIo3RGkDIjUbUpSDP6-Y37bamVBIKOoNSAcZK3Uql-sJeC8UBvFP-wieY5_Y4wcGP5JcclHgjDt3N6sVlBV2I3c2ZpHt5zLEQUE82EZUcNC2E-S3RsPipKljUyMBCBzOwSSALdoZ0VHsZYa_FvBZ8lBRsAq4rzvej76VgL6IS-7wqdUNyj4IBJs654EQT0ACm71Lx54r_GIrzgKeQdQ"/>
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>
                <div className="relative z-10 p-6">
                  <h3 className="font-headline font-semibold text-surface text-xl mb-2">Souk El Had</h3>
                  <p className="font-body text-sm text-surface-variant max-w-md">One of North Africa's largest markets, offering a sensory overload of spices and traditional crafts.</p>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-64 shadow-[0_32px_48px_rgba(34,26,15,0.06)] flex items-end">
                <img alt="Vallée des Oiseaux" className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpnTBhcginOIpIvMp6ENkHPXfrN96fxC4xAGlccUFQ4TbGxdzOvkIjykOhfLOGF-cdtoeQFQXM7cJOntutUFy-D1UT1wEp7qJdspMVpeZmTepwu2dIQ4XBAGsJVra4C-ANz5pgae0btaS5WaT0WpOsifFUEhzNMaxErEBF1OG0Tl8-4dK0i2EpblRA8iuglfKB-6zweiRIOJf4-FD5UATyi_jWOAlecehKrKLEbhTvJoH-19m1oCBwbk_azUEnkx5c3DkU8cEf6emS"/>
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>
                <div className="relative z-10 p-6">
                  <h3 className="font-headline font-semibold text-surface text-xl mb-2">Vallée des Oiseaux</h3>
                  <p className="font-body text-sm text-surface-variant max-w-md">A verdant urban park and small zoo providing a serene escape in the city center.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface/80 backdrop-blur-2xl rounded-t-3xl shadow-2xl">
        <Link to="/" className="flex flex-col items-center text-on-surface-variant/70">
          <span className="material-symbols-outlined mb-1">home</span>
          <span className="text-xs font-semibold">Home</span>
        </Link>
        <Link to="/cities" className="flex flex-col items-center text-primary">
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
          <span className="text-xs font-semibold">Cities</span>
        </Link>
        <Link to="/tickets" className="flex flex-col items-center text-on-surface-variant/70">
          <span className="material-symbols-outlined mb-1">confirmation_number</span>
          <span className="text-xs font-semibold">Tickets</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center text-on-surface-variant/70">
          <span className="material-symbols-outlined mb-1">person</span>
          <span className="text-xs font-semibold">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default AgadirPage;