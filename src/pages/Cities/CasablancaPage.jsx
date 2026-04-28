import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// 1. Scroll Reset Component
// Place this at the top level of your App or inside this page component
const useScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
};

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
      <Link to="/" className="text-2xl font-black text-red-900 tracking-tighter font-['Epilogue']">
        The Atlas Horizon
      </Link>

      <div className="hidden md:flex space-x-10 items-center">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`font-['Epilogue'] font-bold text-sm tracking-tight transition-colors ${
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
          className="px-4 py-2 text-sm font-bold text-[#9e0418] border border-[#9e0418] rounded-lg hover:bg-[#9e0418] hover:text-white transition-all"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 text-sm font-bold bg-[#9e0418] text-white rounded-lg hover:bg-[#c1272d] transition-all shadow-md"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

const CasablancaPage = () => {
  // Trigger the scroll to top when this component mounts
  useScrollToTop();

  return (
    <div className="bg-[#fff8f3] text-[#221a0f] antialiased min-h-screen flex flex-col font-['Be_Vietnam_Pro']">
      <Navbar />

      {/* Changed pt-[72px] to pt-20 to match your navbar h-20 */}
      <main className="flex-grow pt-20">
        
        {/* Hero Section */}
        <section 
          className="relative h-[716px] min-h-[500px] flex items-end pb-12 px-6 lg:px-20 bg-[#f5e6d3] overflow-hidden"
          style={{ 
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAiDMS6i45rJltB73MGPRG5i3iBzY-qy5QOncAXnPUvYAhl5TKgHL2vMQIkmiGz-D4tXLIt5tgB9qnjCZEtWBOKBgSWecka6JYbBHClLsRCEO8NoSQI-HzDP9SE4iETlaLbkQmaHRmWC3qt4USNujDADSN6X6rML-mQ4zUyVKHpSWg8dsGPb6UC4KWA1iYCWwKQESZjEttQUiNzUaEUXK2UtyD8vXqpEqVNd1BQJ9iY1fQ_dtgepgSYtyjcJWFrAQNXpRzU6Wk5gpr0')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f3] via-[#fff8f3]/40 to-transparent"></div>
          <div className="relative z-10 max-w-4xl w-full">
            <span className="inline-block px-4 py-1.5 mb-4 bg-[#9e0418]/90 text-white rounded-full text-sm font-semibold tracking-wide uppercase backdrop-blur-md shadow-lg border border-white/20">
              Destination
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-['Epilogue'] font-black text-[#221a0f] leading-tight tracking-tight mb-4 drop-shadow-sm">
              Casablanca
            </h1>
            <p className="text-xl md:text-2xl font-medium max-w-2xl text-[#5a403e] drop-shadow-sm">
              The White City of the Atlantic
            </p>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-6 lg:px-20 -mt-8 relative z-20">
          
          {/* Info Cards Grid */}
          <div className="grid grid-cols-2 max-w-2xl mx-auto gap-4 mb-20">
            <div className="bg-white p-6 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#e3bebb]/15 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">groups</span>
              <span className="text-xs text-[#5a403e] uppercase tracking-wider font-semibold mb-1">Population</span>
              <span className="font-['Epilogue'] font-bold text-[#221a0f] text-lg">3.5M</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#e3bebb]/15 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">mosque</span>
              <span className="text-xs text-[#5a403e] uppercase tracking-wider font-semibold mb-1">Famous For</span>
              <span className="font-['Epilogue'] font-bold text-[#221a0f] text-lg">Hassan II</span>
            </div>
          </div>

          {/* Description Section */}
          <section className="mb-24 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 pr-0 lg:pr-12">
              <h2 className="text-3xl md:text-4xl font-['Epilogue'] font-bold text-[#221a0f] mb-6">
                Where Heritage Meets Horizon
              </h2>
              <div className="space-y-6 text-[#5a403e] leading-relaxed text-lg">
                <p>
                  Casablanca is the economic heartbeat of Morocco, a sprawling metropolis where the intricate geometries of traditional Maghreb architecture collide with sweeping Art Deco boulevards.
                </p>
                <p>
                  From the awe-inspiring minaret of the Hassan II Mosque, seemingly floating on the Atlantic, to the bustling, labyrinthine alleys of the Old Medina, every corner tells a story of a modern African powerhouse.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full relative">
              <div className="absolute inset-0 bg-[#ffb3ae]/20 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd1SCe79uJZMypWvgFJmWb6fLqqIHG3izLtwxzlgHvMMDLRcffKsg3Y1Bt6lGzwcHQEKUyPp3AMG5FgSxW64EIpoVAgzGVq7d07DBwNye2652UzkdRPJvBHKL6VKi5hVwvmuv__umjWsvbXfxJCR4eVWKzBACCop2FGkpKpn_hDphv4ev2JnVVk8zkGQE3zoSUHjFv9AyWzSsjbWbslpY0uzi_2yzKD1Vwe3Omj7omjjG38Mv1BIwGTzVg1Q87gH1v1iEDoN38Rpew" 
                alt="Casablanca Architecture"
                className="w-full h-auto rounded-2xl object-cover shadow-xl border border-white/10 aspect-[4/3]"
              />
            </div>
          </section>

          {/* Attractions Gallery */}
          <section className="mb-24 bg-[#fff2e2] -mx-6 lg:-mx-20 px-6 lg:px-20 py-20">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-['Epilogue'] font-bold text-[#221a0f] mb-12 text-center">
                Iconic Landmarks
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
                {/* Large Card */}
                <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoXqICo-_l9fUehyYqW6ADoIeviXTd6BoGBaNQwgFtQWriZKFR0u1GcNJAdWXhEMEKOqB4d-o6SRSP_NwSyAuneJViB9lhpm1JVscnKdz7wXy5tHQ-okcecC12OjPuEnqP1K-Gl9SHbB_6ePv1qMJzhnnOy8UjDcsQLoi-Vw3-spUK005YWDVBlMHusTplszXtjZgjRcrI5wdg-E_uv3hzdcWg9LEGtFIdaBYul46GxliZVmmRf3Ik9tIRBOwr3QV-nu0VDQz3kOlP" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Hassan II Mosque" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 via-[#221a0f]/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-['Epilogue'] font-bold text-white mb-2">Hassan II Mosque</h3>
                    <p className="text-white/80 text-lg max-w-xl">An architectural masterpiece built partially over the sea, featuring a 210-meter minaret.</p>
                  </div>
                </div>

                {/* Square Card 1 */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfplWnsE0KJgdK18FPNOA2KXjtvp2RnVZXh9ChcFq2s6W1X4-RLwA11bmhZQWsPL4g2RBWWwXRwOJSYfzWMsS447Ab8J2xb1aN3x-C4geSjhroOQqnftIivb_XN_W6ARc0PcualuuT8JqpaOnDLX27b9_JsZSMRCmpGpC3F0AsTdZNACrNZmG0WNLfDfQ2-0bXXcj3Kg5lg2o6-YMgUrjh8_3lwi4Wy43Z-pKGc2rTzUtBG3LapqCyR78wUzpXmI3DvJOJ4D4OODgM" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Old Medina" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-['Epilogue'] font-bold text-white mb-1">Old Medina</h3>
                    <p className="text-white/80 text-sm line-clamp-2">The historic heart of the city, full of vibrant life and hidden gems.</p>
                  </div>
                </div>

                {/* Square Card 2 */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAovlIAIGzIXbQ5pYZnteN-lKdhxzW4Vqhe00LMwTLIkWFkNvk9-Km5-qkgmkdfCceFICl7eCw3xITVT3umNKp1TJFkhFLWO9Ze1LpJQ0qCnNetW1nDYeN1jO0s9vC5lSzqUvP6ZRMsHXwJtbAwM9FxQB2LnOqtg88Jxe9wxgm_nwBjMTjtvv11Ma_wRHtOdENCEegn2UV350BGN1NfMgZ3L1xBji9EqmHQJ6eZxPMcYEOYjP2H8w4_MMpTEY11_JqZJQJQb3AkptXg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="La Corniche" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-['Epilogue'] font-bold text-white mb-1">La Corniche</h3>
                    <p className="text-white/80 text-sm line-clamp-2">A bustling oceanfront promenade offering spectacular Atlantic views.</p>
                  </div>
                </div>

                {/* Wide Card */}
                <div className="col-span-1 md:col-span-2 lg:col-span-3 row-span-1 relative rounded-2xl overflow-hidden group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJz1-ylue6INjjnDOg8ZX0WVc9gweEccgn5KgSHH0PoMO7mXIwkf2NJ4GLx_JEB73NtZbRKHM5TylmRy5VWC_Ngt8uGM-lMABSLv7ewHaICY1LT9715ZDhusK_4X0EvvhPyZDB3IIABNC8xV6Vt_xhh3Ip-gsRKKfhvNppwDRFzuyr1vlmO9av0oY8zWFvV5Au3ZqChXJ7iHOx3feKop-Sv1Xj8Olsc_7LTXfUoJTXicRbAOU7lLSkiqW1BwPl4zEcQ0GptCMbXfDS" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Quartier Habous" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 via-[#221a0f]/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full md:w-2/3">
                    <h3 className="text-2xl font-['Epilogue'] font-bold text-white mb-2">Quartier Habous</h3>
                    <p className="text-white/80 text-base">Blending traditional Moroccan architecture with modern French urban planning.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CasablancaPage;