import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const FesPage = () => {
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
          <button className="text-red-800 p-2"><span className="material-symbols-outlined">notifications</span></button>
          <button className="text-red-800 p-2"><span className="material-symbols-outlined">favorite</span></button>
        </div>
      </nav>

      <main className="flex-grow pt-[72px]">
        <section className="relative h-[716px] flex items-end pb-12 px-6 lg:px-20 bg-[#f5e6d3] overflow-hidden" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA39yP_9K0198XYC4PCLAmCcW9RQZ9XqAn9esHbkDnXMQrZFhVg7xICHWqI3N_6Owu_MDMjxChHr9T9ojfh_tHyDaIIJEZdYACPTDJBSFVLegOGMAxPGHplN86wd-k7ciVXyRihCy10Di0eF8W-yO7ZBDEs4uFAkHkUTXwTMJGJ-YqrmeSYUydmqtK47XFtmWOuDClXyBgnF1S1E8V_ChEHdbuS5U-5u03JDyS9SsVtSqoWRJvNVCIdtZ7vK3EOFSNWQLde6xPEGoDh')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f3] via-[#fff8f3]/40 to-transparent" />
          <div className="relative z-10 max-w-4xl w-full">
            <span className="inline-block px-4 py-1.5 mb-4 bg-[#9e0418]/90 text-white rounded-full text-sm font-semibold uppercase backdrop-blur-md">Spiritual Capital</span>
            <h1 className="text-5xl md:text-7xl font-['Epilogue'] font-black text-[#221a0f] leading-tight mb-4">Fès</h1>
            <p className="text-xl md:text-2xl font-medium text-[#5a403e]">Ancient Medina & Intellectual Heritage.</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 lg:px-20 -mt-8 relative z-20">
          <div className="grid grid-cols-2 max-w-2xl mx-auto gap-4 mb-20">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e3bebb]/15 flex flex-col items-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">groups</span>
              <span className="text-xs text-[#5a403e] uppercase font-semibold">Population</span>
              <span className="font-bold text-lg">1.2M</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e3bebb]/15 flex flex-col items-center">
              <span className="material-symbols-outlined text-[#9e0418] mb-3 text-3xl">mosque</span>
              <span className="text-xs text-[#5a403e] uppercase font-semibold">Famous For</span>
              <span className="font-bold text-lg">Ancient Medina</span>
            </div>
          </div>

          <section className="mb-24 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-['Epilogue'] font-bold text-[#221a0f] mb-6">The Spiritual Capital</h2>
              <div className="space-y-6 text-[#5a403e] text-lg leading-relaxed">
                <p>Morocco's oldest imperial city, founded in the 8th century, stands as the spiritual epicenter of the country.</p>
                <p>The Fes el-Bali medina is a UNESCO site and remains the world's largest car-free urban area.</p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full relative">
              <div className="absolute inset-0 bg-[#ffb3ae]/20 rounded-2xl translate-x-4 translate-y-4 -z-10" />
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaXkzdtM2JLVZRLVTXndtsmWv9n4zlvGRFFFw4v-hSd-28bjdI4Cfyo49t3LtSFkIUIl28FrseJQdovWlsoTuFSer_sGsEZtjG8hKZ0qMCAogfebUcGYsHSrL6Iyp9Hp5pycnI_wJvd2bb4Ez4MYxogKY_dSDj4UeWYwwZIPwbMgWf6GY8dQ54YwsT6zcpxxPpLzhq0P6WVszivwYVxyaduxdA1aOTjTsj_dE_or2qs2ZJc7WYTPNEdPy-Xs0dhx0sr4HC7h-xdqVs" alt="Interior" className="w-full rounded-2xl shadow-xl aspect-[4/3] object-cover" />
            </div>
          </section>

          <section className="mb-24 bg-[#fff2e2] -mx-6 lg:-mx-20 px-6 lg:px-20 py-20 rounded-3xl">
            <h2 className="text-3xl font-['Epilogue'] font-bold text-center mb-12">Iconic Landmarks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
              <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgX8nko0uqSt1ZUx8XMlU-s5hxIqXgZ2zXe-SJkerQ4hf9Ds92j8QUQgyJnKio3d7SJI5e3YUAYLmND-uGU3ubmQtIkpv-JPs-MOhXeD1KDRdjIi9W4xEiOEFz8HP0_2oPuuM4J04Pn2AGOYWwaXLfOl0uQTuRsrPzr689mTq84dOGOB8rX4UwONJh_KPveJXwY7uIUy2oaFKLbJfD5J2xmqrhaJnwLSNssjUW8rKogwD_0mj0vg7n49WFUNuoZa63wB6aZrwaIU99" alt="Tannery" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f] via-[#221a0f]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-3xl font-['Epilogue'] font-bold text-white mb-2">Chouara Tannery</h3>
                  <p className="text-white/80 text-lg">One of the oldest tanneries in the world, operating since the 11th century.</p>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuArU56ZjfrXv0d3kbNaug9vrk0guFUcJ1fYtXZ7SWj1UH3MRg4_4EETgzRf8GathH2Rqo4nu7m-9vCJ1-H4MMjGLCnk46ayu7UpfBMe-nybsFDX5HP95TDs_nR5voKFsdAzFzDDOdTZJGj-9WMv6jpE_xiPYcyQ_yt93IEah9RrbuygiaZvVD-DCZUPA-BY0TNoP5YjhiUnUex0E-PhH9j15VV2XSbuHsxdIP8inTXMCOAVdpKQB0lL69-2lrI5HuIpZpFOY64L5Yzw" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" alt="Madrasa" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f] to-transparent" />
                <div className="absolute bottom-0 p-6 text-white font-bold">Al-Attarine Madrasa</div>
              </div>
              <div className="relative rounded-2xl overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT-Uyq4U-T1P55KgyhAKW_76ibrGP3iYNK9DlNbph2arojyPV3TBqyJcGH8Q4i3xnYOV5uRvgfX2qa2m-mrHTPAeix2kjusW8QUDcUiVH3ZZPaXeHj2SWfnVU-6uK7p0qQlZh7pTlrDuZnm9WrCJnFCysYzfbezhxwqj170dKUY107_HB5OV2Bd5tPE8MHst7KYMLhGU-YgiUiWYaSxu9QB-QiiM22-mLO5kcmjihmml-pyMH_1uzu5NBn2p4c9F0gsfzW6_aOwmpm" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" alt="Alley" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221a0f] to-transparent" />
                <div className="absolute bottom-0 p-6 text-white font-bold">Fes el-Bali Alleyways</div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default FesPage;