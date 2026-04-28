import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';


const useScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
};

const RabatPage = () => {
  useScrollToTop();

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col font-body">
      <main className="flex-grow">

        {/* Hero Section */}
        <section
          className="relative h-[716px] min-h-[500px] flex items-end pb-12 px-6 lg:px-20 overflow-hidden"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuApRApgH1Qutt5I3kWEuFsYBnmqi03uYLNniElvev4pGfKaYdh9p1MFcs2gKEXxURlz6PEZk_-POF2PQZyfQguPjjZq-dyL6MpPzRNUAH64D1VRvxkK-_nKVq65XJhXA8mlDu3Ot7LeavXS1pZRPGZPigdjM7dkmZ6GNmn72M_NmTKghnoDg-k1h_u5bqXbcA8UUceVwGQyDMOM-Ld94T9K_ItRUzGfS2tn4afvimMHmy-8fspZVw5Iha8ubepEEfMePqNe_KaL0yWE')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/30 to-transparent" />
          <div className="relative z-10 max-w-4xl w-full">
            <span className="inline-block px-4 py-1.5 mb-4 bg-primary/90 text-on-primary rounded-full text-sm font-semibold tracking-wide uppercase font-body backdrop-blur-md shadow-lg border border-white/20">
              Destination
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-headline font-black text-white leading-tight tracking-tight mb-4 drop-shadow-sm">
              Rabat
            </h1>
            <p className="text-xl md:text-2xl font-body text-white/80 font-medium max-w-2xl drop-shadow-sm">
              The Administrative Heart & Modern History of Morocco.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 lg:px-20 -mt-8 relative z-20">

          {/* Info Cards */}
          <div className="grid grid-cols-2 max-w-2xl mx-auto gap-4 mb-20">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/20 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-primary mb-3 text-3xl">groups</span>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold mb-1">Population</span>
              <span className="font-headline font-bold text-on-surface text-lg">1.2M</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/20 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-primary mb-3 text-3xl">account_balance</span>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold mb-1">Famous For</span>
              <span className="font-headline font-bold text-on-surface text-lg">Capital City</span>
            </div>
          </div>

          {/* Description */}
          <section className="mb-24 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 pr-0 lg:pr-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-6">
                A Blend of Modern and Ancient History
              </h2>
              <div className="space-y-6 text-on-surface-variant font-body leading-relaxed text-lg">
                <p>
                  Rabat is the elegant capital of Morocco, a city where the intricate geometries of traditional Maghreb architecture harmonize beautifully with sweeping modern boulevards. It is a place that looks forward while remaining deeply anchored in its rich historical soil.
                </p>
                <p>
                  From the awe-inspiring ruins of the Chellah Necropolis to the sophisticated contemporary art spaces, every corner tells a story of a nation proud of its roots. The city's vibrant energy is palpable in its serene gardens, chic cafes, and the relentless hum of its cosmopolitan streets.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full relative">
              <div className="absolute inset-0 bg-primary-fixed-dim/20 rounded-2xl translate-x-4 translate-y-4 -z-10" />
              <img
                alt="Atmospheric street view in Rabat"
                className="w-full h-auto rounded-2xl object-cover shadow-xl border border-white/10"
                style={{ aspectRatio: '4/3' }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgXJ-3wW6yjzyqP0YQ9tiQyZ6OWQeIpxHgP_CHwXwy8ca0A7JrDInSOeeIyg-pX_B1qJ5JSl-_TKhRGEVQ6oAX0H4WTKblCUs0G7-7SGPK54o9w4WKXC4lLVLvI2XPjRnyVn5zarH2OAkq4dJcvHrvDYNP9DB5082EMusHUuItFX8NPs4jhKAk9V65fkVmYrZHvH_q4SEJ0jVLZx43DZ-__SIg4sn1VIbZUU1aUkJhZwVXRfBgPhm2QE6NvhF1o0qipo6s-uyHs_Rh"
              />
            </div>
          </section>

          {/* Landmarks Grid */}
          <section className="mb-24 bg-surface-container-low -mx-6 lg:-mx-20 px-6 lg:px-20 py-20 rounded-3xl">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-12 text-center">
                Iconic Landmarks
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">

                {/* Large Card */}
                <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                  <img
                    alt="Chellah Necropolis"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZwEFMdGjMXKpHs_UmH5QNiQbQKNFws6g-sqCL2Y_dGIzG9Fd5BVu0HWSNLCgGcgoyIXUzojMdgoZkbLMszkk2TtqNqq8wDVIfPEm2R11x96q8fsIv9r6rrqtOudxCE6TnmHtQk-olDalgXDDlNhmO_lThr9Sbdjl-_LujO74bFC6EZRZ8O6jxY-C49tq4fCUoGPaBJfO_0WtOIq6Tw8s1W1ewW7sase8PO0xF6WEK9daC6ncnl75Uc-Vw7O0dxps7vUabe-rotHvH"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-headline font-bold text-white mb-2">Chellah Necropolis</h3>
                    <p className="text-white/80 font-body text-lg max-w-xl">
                      Wander through the layered history of Roman ruins and a medieval Islamic necropolis, a peaceful retreat where history meets nature.
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <img
                    alt="Mohammed VI Museum"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS4BKC7LeewTmbEMJD9RUbu9jHtKnrhK1SCI3qbQGkH7ZhRdjrzj8Uy5Rl3Y1_yEezcuN_N3iRcXXFS5Rc9SBnQgTTpR_7Hq5r182TTdXMyR5KT9dmGKXke9Go2p0ayxr8V-Y_1eFB8U47FC2Lrs3k70OF0nh2v3sby8fTztv0NzdH9xEXGzDm65ldPByUAz9Iby2XZJr3S4WxJ9U5oIDtEhUWkpUnbKMGJR1nuEz3t8LFz8u0UwGKm57az-wLgF-qKUYR4njcY7uk"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-headline font-bold text-white mb-1">Mohammed VI Museum</h3>
                    <p className="text-white/80 font-body text-sm line-clamp-2">
                      A stunning showcase of modern and contemporary Moroccan art in an architectural masterpiece.
                    </p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <img
                    alt="Mausoleum of Mohammed V"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm-NEvKNEf33cdy87H7RJlITOOMZM7o_pxxbZ4P1-qMVI3UUTJN-2qKTdKnDm4Wn-BRu-4tijKqo4z8vP5pJmREpvfFLOwb234OQHrLeuMAt9snBqevpqTo8AnVfisyomdVEWsH2PuUyHvHG-O2n6TzYOZJ57S1bhudrDvgS6Rx9mPZYdO2uU7JNm2dY8JPvtOyAlDbNMZcB4P97Jy27C4brfZL3LiNci0IWBIv9AlOJh64pm9yaHybuldcumFtIEiyGmYIP-GxWS_"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-headline font-bold text-white mb-1">Mausoleum of Mohammed V</h3>
                    <p className="text-white/80 font-body text-sm line-clamp-2">
                      A masterpiece of modern Alaouite dynasty architecture, featuring exquisite zellige tilework and carved plaster.
                    </p>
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

export default RabatPage;