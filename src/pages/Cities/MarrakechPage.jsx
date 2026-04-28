import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const MarrakechPage = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="bg-[#fff8f3] text-[#221a0f] antialiased min-h-screen flex flex-col font-['Be_Vietnam_Pro']">
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm flex justify-between items-center px-8 h-20 max-w-full">
        <Link to="/" className="text-2xl font-black text-red-900 tracking-tighter font-['Epilogue']">The Atlas Horizon</Link>
        <div className="hidden md:flex space-x-10 items-center">
          <Link to="/cities" className="font-['Epilogue'] font-bold text-sm text-red-800 border-b-2 border-red-800 pb-1">Cities</Link>
          <Link to="/matches" className="font-['Epilogue'] font-bold text-sm text-stone-600 hover:text-red-700 transition-colors">Matches</Link>
          <Link to="/my-trip" className="font-['Epilogue'] font-bold text-sm text-stone-600 hover:text-red-700 transition-colors">My Trip</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/signup" className="px-4 py-2 text-sm font-bold bg-[#9e0418] text-white rounded-lg shadow-md hover:bg-[#c1272d]">Sign Up</Link>
        </div>
      </nav>

      <main className="flex-grow pt-[72px]">
        <section className="relative h-[716px] flex items-end pb-12 px-6 lg:px-20 bg-[#f5e6d3] overflow-hidden" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAfDYISSl9bvcSi7wZ_Z-htT3fyQVV_BscQiYHEO8wx82tMyf7XaHbZ3LUqqDgosK4_5BglUzS2PpWjFR_DPj1MM_3rNTC7MP2JX37y3JIhUIyCQFIMLmK5YNT5kfDbb4OY27b4HrKFjx4fqUUBewcTlD7Oi_DZ2Ft7rDnY0AZLcLUxz7LNrg-DG5ao_OHt38B05gBV2AtFeQjb8i57QKajWELG08e6KwkRfym__nJnETfStLSMOs44ZnWWaPvd3BbSJeTQdyE6d_x_')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f3] via-[#fff8f3]/40 to-transparent" />
          <div className="relative z-10 max-w-4xl w-full">
            <span className="inline-block px-4 py-1.5 mb-4 bg-[#9e0418]/90 text-white rounded-full text-sm font-semibold uppercase backdrop-blur-md">Destination</span>
            <h1 className="text-5xl md:text-7xl font-['Epilogue'] font-black text-[#221a0f] leading-tight mb-4">Marrakech</h1>
            <p className="text-xl md:text-2xl font-medium text-[#5a403e]">The Red City</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 lg:px-20 -mt-8 relative z-20">
          <div className="grid grid-cols-2 max-w-2xl mx-auto gap-4 mb-20">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e3bebb]/15 flex flex-col items-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">groups</span>
              <span className="text-xs text-[#5a403e] uppercase font-semibold">Population</span>
              <span className="font-bold text-lg">~1 Million</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e3bebb]/15 flex flex-col items-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">star</span>
              <span className="text-xs text-[#5a403e] uppercase font-semibold">Famous For</span>
              <span className="font-bold text-lg">Vibrant Souks</span>
            </div>
          </div>

          <section className="mb-24 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-['Epilogue'] font-bold text-[#221a0f] mb-6">The Pulse of the Red City</h2>
              <div className="space-y-6 text-[#5a403e] text-lg leading-relaxed">
                <p>Marrakech is a sensory explosion of color, sound, and history, known for its distinctive sandstone buildings.</p>
                <p>Its architecture displays traditional Islamic design, from the Koutoubia Mosque to grand palaces and hidden riads.</p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full relative">
              <div className="absolute inset-0 bg-[#ffb3ae]/20 rounded-2xl translate-x-4 translate-y-4 -z-10" />
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCKeNvk4g1K7Dl7x-MnYyCjszbOAuY1jbjPI1M5FoszvM6V1WeJymHHeKJTsZoAdddCh4mARI1XbT1sXbILSK5cDShXNlVPC_MUalybJNQzQuRan0dDfRbY1ITp8qlyPqVkhap6BxIUy0ShArIvuNIABbDXIViCOHVbvHP4benA6xLiSjfDXGrLjQ4wHLDJtRbkb28OExVAvdd6O9nlEwaDSlQnAeHMqBVJ1V1moRqMDtMwfgApXTPsUkic5mJg_u8uzkin9EHpRik" alt="Marrakech" className="w-full rounded-2xl shadow-xl aspect-[4/3] object-cover" />
            </div>
          </section>

          <section className="mb-24 bg-[#fff2e2] -mx-6 lg:-mx-20 px-6 lg:px-20 py-20 rounded-3xl">
            <h2 className="text-3xl font-['Epilogue'] font-bold text-center mb-12">Iconic Landmarks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
              <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxYqjboKvhYFVaqCz3nkk-TDQSeJXfipy85Q&s" alt="Majorelle" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f] via-[#221a0f]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-3xl font-['Epilogue'] font-bold text-white mb-2">Majorelle Garden</h3>
                  <p className="text-white/80 text-lg">A botanical masterpiece of vivid blues and exotic flora.</p>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZwWDBXKVL-JWJdaWotCeGcaUvx6uD-OZ_7hQqlYP-_i8oe6B0vwOA-co51J-C3UMGXcqw0DO5VWeMHOVjNZiPMipDHbihozg1M12PdReSUr-MhZoQYmtKpwNLmx_0vRYYLIP5vO8IPBNrag4C2zB4eI2on1SYBqx9tzvGssxOvY1NCpPpx5TvufFnW84N4TPWDyZl8T_OkWZKBtGP7fmsKK7XZPTPmFrfWI-8_V9rpWMuucsntiUfqAlhfGT3e8GSLFahfHEZgXH_" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" alt="Bahia" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f] to-transparent" />
                <div className="absolute bottom-0 p-6 text-white font-bold">Bahia Palace</div>
              </div>
              <div className="relative rounded-2xl overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO156AXhvU5IQDUmLF4BGyalXNv3PuFF2Cz76g5SXh8Avw59S8v0y9tt1dkChPdWyqpe4z3KDBxGzDuQUct20UkOlblXdQ35qLPiaQesDCXNbZirg5Uc_bUx9H1vZITjNKi_OX0cChEQ_2Ujc6shbph6Jbx-KRF5Jq30lbt0F4jqQMw39UcPSydo3BVrv3ix6TqLjG81wmuJ8eBuUlorfbk_00PVCWQVNDW4tSuIsH9fmnFr42b-W5J3XiPiDuknkR8LY_Lmu57iRG" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" alt="Medina" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f] to-transparent" />
                <div className="absolute bottom-0 p-6 text-white font-bold">The Medina</div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default MarrakechPage;