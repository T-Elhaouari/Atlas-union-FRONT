import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Scroll Reset Hook to ensure page starts at the top
const useScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
};

// Your provided Navbar Component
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

const TangierPage = () => {
  useScrollToTop();

  return (
    <div className="bg-[#fff8f3] text-[#221a0f] antialiased min-h-screen flex flex-col font-['Be_Vietnam_Pro']">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section 
          className="relative h-[716px] min-h-[500px] flex items-end pb-12 px-6 lg:px-20 bg-[#f5e6d3] overflow-hidden"
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAXI0_ZTp9pYuLdNbYRWIsJMjH-4OH9hGV2lbky5BO3-Z4c799Dm8EjedZvqkzoqZVTncMow4ibPaGl2w7eXGGcOJNrty2BGqv72sLaI8wGDeie5DANWtN3igp8JtgYtPImEwVFKsVbpNEVOupOBoRxKrGems-zMfDEmVlxv5gTYIerRB7FqUvyiyqfonc94U-6JL5qm7fZkzdETB5ywWt6OcLGXeH5nkfQ_XA3KelUZGecqhO0Y0xfsko5GKvaQeB8hwCYOD3Mo6bn')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center' 
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f3] via-[#fff8f3]/40 to-transparent" />
          <div className="relative z-10 max-w-4xl w-full">
            <span className="inline-block px-4 py-1.5 mb-4 bg-[#9e0418]/90 text-white rounded-full text-sm font-semibold tracking-wide uppercase backdrop-blur-md shadow-lg border border-white/20">
              Destination
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-['Epilogue'] font-black text-[#221a0f] leading-tight tracking-tight mb-4 drop-shadow-sm">
              Tanger
            </h1>
            <p className="text-xl md:text-2xl text-[#5a403e] font-medium max-w-2xl drop-shadow-sm">
              The Gateway to Africa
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
              <span className="font-['Epilogue'] font-bold text-[#221a0f] text-lg">1.1M</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#e3bebb]/15 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">explore</span>
              <span className="text-xs text-[#5a403e] uppercase tracking-wider font-semibold mb-1">Famous For</span>
              <span className="font-['Epilogue'] font-bold text-[#221a0f] text-lg">Gateway to Africa</span>
            </div>
          </div>

          {/* Description Section */}
          <section className="mb-24 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 pr-0 lg:pr-12">
              <h2 className="text-3xl md:text-4xl font-['Epilogue'] font-bold text-[#221a0f] mb-6">Where Continents Meet</h2>
              <div className="space-y-6 text-[#5a403e] leading-relaxed text-lg">
                <p>
                  Perched on the Strait of Gibraltar, Tangier is a vibrant tapestry of cultures, acting as a bridge between Europe and Africa. Its rich history as an international zone has cultivated a unique cosmopolitan atmosphere that continues to enchant artists, writers, and travelers.
                </p>
                <p>
                  During the 2030 World Cup, Tangier will offer an unparalleled blend of modern maritime infrastructure and deep-rooted heritage.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full relative">
              <div className="absolute inset-0 bg-[#ffb3ae]/20 rounded-2xl transform translate-x-4 translate-y-4 -z-10" />
              <img 
                alt="Grand Socco Marketplace" 
                className="w-full h-auto rounded-2xl object-cover shadow-xl border border-white/10 aspect-[4/3]" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuARpUAhFMRTbstfusnyuUWPAuCKL2kLFRO9DgyLAmOeGcuGcDBi6Q5rc9alDdK5Z8O5TxXbATd6mCqEQ49RA-KYtOMWccB0ovqz5kFt6oPBm9EchyQ_mq2y7DEEDJZD4dS9BclIAFYlCzPJuh9rHOm68Sw8gBnncMbvt5WrYfmLwLCLuSP_JICURUjohRjB_xYLov4lC2K5G1ZUX6pXCBfuw34iSuvALONOTjkKOsT3jNocCX3tKbzIpFrvoE8c3vyCnqo8SgfBqTx-" 
              />
            </div>
          </section>

          {/* Attractions Gallery */}
          <section className="mb-24 bg-[#fff2e2] -mx-6 lg:-mx-20 px-6 lg:px-20 py-20 rounded-3xl">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-['Epilogue'] font-bold text-[#221a0f] mb-12 text-center">Iconic Landmarks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 auto-rows-[300px]">
                
                {/* Large Card */}
                <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                  <img 
                    alt="Grand Socco" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0gEig7OQVBaSiCHAj_vwjPDprcz9adQ_tpH2brkClcBNiGNVOWlVaX9G-b2OcxM4ioKhpOkBaX9XoEhSbXyQHJ8tozUZ_5S0DThohd3bbGnbeSxl_vCzXHbWG5KyXB-s6GroqI5kzverimjz8KuYq-mPKUNlpL9cj7GhuJ5vBWvB4v2W1QOyWa9fgKvqDUx8hNXkYJh7lcKlKrA2I9qNkF_pXmD220SkqAqpqY1fN2-jcWSfefmPVwCjtiHvJ9HcoZEKPNF_0WO0U" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 via-[#221a0f]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-['Epilogue'] font-bold text-white mb-2">Grand Socco</h3>
                    <p className="text-white/80 text-lg max-w-xl">The beating heart of Tangier, where the medina meets the modern city in a vibrant display of daily life.</p>
                  </div>
                </div>

                {/* Square Card 1 */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <img 
                    alt="Kasbah Museum" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6xJTJARCX9s3Xf0WHUTPHZ7ufC-nhaQ8lRy6uzruVWIhXYsEklmn9hyg-c0SL8d70GQUFPyskzV01VEn_NE-KqMb5rkWtfErj4PakSI_NNVcjXXDDO9SgSZIFfQmbSl5FRBulasswyvnJxBF8NSFoqskkraGNFTJxsQz_8bq23whzJY2NP0qqPDk1g3FbCfSjNO4a9ngDPn3rCmCbhc8whLyJn9_Ocjqq4RULBqgG8eh0cyTsGbl1_EwYBKU8B7oJFMGLQbj7tvi2" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-['Epilogue'] font-bold text-white mb-1">Kasbah Museum</h3>
                    <p className="text-white/80 text-sm line-clamp-2">Housed in a former sultan's palace, showcasing artifacts that trace Morocco's diverse history.</p>
                  </div>
                </div>

                {/* Square Card 2 */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <img 
                    alt="Cape Spartel" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuATSawuFOvLPK5mGSNclPisPLHa1m1fRBKi20S-2hHFONraFXHUDJEsnGwsUot745bCedMW8OploHBxfwPa-KwSaa5LUalIx0O4yn-xEzepjsp2zq1NOZI32Aj9o8UwV6CF-mVYMcsVvKjcpHuS1XlChHMSGJFw_DbB5csHdFj35cQ2ZsSn5PLzEZOesncQuoihp2aGDbscy5wpV_ggzROPoX1a19jA_oQAq1NfM1g91cmD4Fwd1opF1xtttcXx5z8SvxUatUOBopHK" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f]/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-['Epilogue'] font-bold text-white mb-1">Cape Spartel</h3>
                    <p className="text-white/80 text-sm line-clamp-2">Witness the dramatic point where the Atlantic Ocean meets the Mediterranean Sea.</p>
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

export default TangierPage;