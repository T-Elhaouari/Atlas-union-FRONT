// FAQ.jsx
import { useState, useEffect, useRef } from 'react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState({});
  const [visibleItems, setVisibleItems] = useState({});

  const faqItems = [
    {
      id: 1,
      question: "What is The Atlas Horizon?",
      answer: "A platform dedicated to planning your World Cup 2030 trip to Morocco. We bring together cultural experiences, match information, and logistics.",
      keywords: "what is the atlas horizon?"
    },
    {
      id: 2,
      question: "What information can I access without an account?",
      answer: "Explore host cities, culinary and activities. For detailed activities, transport, and budget planning, please log in.",
      keywords: "what information can i access without an account?"
    },
    {
      id: 3,
      question: "How can I get personalized travel help?",
      answer: "Log in to access our Horizon for a custom itinerary tailored to your stadium visits and cultural interests.",
      keywords: "how can i get personalized travel help?"
    },
    {
      id: 4,
      question: "Is the AI assistant free?",
      answer: "Basic planning and budget estimation are free after login. Premium real-time travel alerts require an Atlas Pass.",
      keywords: "is the ai assistant free?"
    },
    {
      id: 5,
      question: "Which cities host the World Cup 2030?",
      answer: (
        <div>
          <p className="text-on-surface-variant mb-6">The tournament will be hosted across these iconic locations:</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {["Casablanca", "Rabat", "Fès", "Marrakech", "Tanger", "Agadir"].map(city => (
              <div key={city} className="flex items-center space-x-3 bg-surface-container-low p-3 rounded-lg">
                <span className="material-symbols-outlined text-secondary">location_on</span>
                <span className="font-bold">{city}</span>
              </div>
            ))}
          </div>
        </div>
      ),
      keywords: "which cities host the world cup 2030?"
    },
    {
      id: 6,
      question: "What is the estimated travel budget?",
      answer: "Our platform generates personalized estimates based on your preferences, group size, and preferred accommodation type.",
      keywords: "what is the estimated travel budget?"
    }
  ];

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setVisibleItems({});
      return;
    }

    const term = searchTerm.toLowerCase().trim();
    const newVisible = {};
    
    faqItems.forEach(item => {
      const questionMatch = item.question.toLowerCase().includes(term);
      const answerMatch = typeof item.answer === 'string' ? item.answer.toLowerCase().includes(term) : false;
      const keywordMatch = item.keywords.toLowerCase().includes(term);
      
      if (questionMatch || answerMatch || keywordMatch) {
        newVisible[item.id] = true;
      } else {
        newVisible[item.id] = false;
      }
    });
    
    setVisibleItems(newVisible);
  }, [searchTerm]);

  return (
    <div className="bg-surface font-body text-on-surface">
     

      <main className="relative z-10 pb-28">
        {/* Zellige Pattern Background */}
        <div className="fixed inset-0 pointer-events-none -z-10">
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239e0418' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4V4H6z'/%3E%3C/g%3E%C2%A0%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 pt-20 pb-16 text-center">
          <h1 className="font-display font-black text-5xl md:text-7xl text-primary tracking-tighter mb-6">
            Frequently Asked Questions
          </h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12">
            Everything you need to know to plan your journey for Morocco 2030.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-16 py-5 rounded-xl text-on-surface placeholder:text-outline/60 transition-all duration-300"
              placeholder="Search for questions about cities, AI help, or logistics..."
              id="searchFaq"
            />
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="max-w-4xl mx-auto px-8 space-y-6">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-outline-variant/30"
              style={{ display: visibleItems[item.id] === false ? 'none' : 'block' }}
            >
              <div
                className="p-8 cursor-pointer flex flex-col"
                onClick={() => toggleItem(item.id)}
              >
                <div className="flex justify-between items-center gap-4">
                  <h3 className="font-display font-bold text-xl text-on-surface">{item.question}</h3>
                  <span className={`material-symbols-outlined text-primary transition-transform duration-300 ${openItems[item.id] ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </div>
              </div>
              <div className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${openItems[item.id] ? 'max-h-[800px]' : 'max-h-0'}`}>
                <div className="px-8 pb-8">
                  <div className="text-on-surface-variant leading-relax">
                    {typeof item.answer === 'string' ? (
                      <div className="pb-8">{item.answer}</div>
                    ) : (
                      item.answer
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Experience Grid (Visual Highlights) */}
        <section className="max-w-7xl mx-auto px-8 mt-28">
          <h2 className="font-display font-black text-3xl text-on-surface mb-12 text-center">Plan Every Detail</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Stadium Card */}
            <div className="group overflow-hidden rounded-xl bg-surface-container shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Grand Casablanca stadium exterior"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR4tGayuB8ZhT9n1YiLcI0G6ax3QA2zdkV83LCAM_q5HM_pnou8K9-LZuQR2REvs8ljVirVAveiILkTjYlPxPK30yq_BOFx1UncldIhe9ZJDLHMPxqKkyAwID-yWfD80DyrePP0smzbC_kDEbCAWx_u4DC0SYQBPaHkU_Old13LXQCQa_jOebUHmfL2-vyd5Kesy-GZMN2X507DhZj8vbFNyoCwKpqCuMNBC2zDI21fOp7-UwSGL_Gs8Hn6YQ1a5fNLEAZZu0x2u5g"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-on-surface-variant">Access detailed seating charts and arrival guides.</p>
              </div>
            </div>

            {/* Stay Card */}
            <div className="group overflow-hidden rounded-xl bg-surface-container shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Traditional Moroccan riad courtyard"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAXPneAN4X9rllirrZOaLUaxp3mYK2-RbV_Ymr-9qWWYLc9wqVstgrOGAAJf2QyTHnfW_9uczwORCSu1qDJASobJwtnCBOUiYipN3eBIP9Rhhb014rqQjxuJuQe-KB3PFfsGzqKYCLKIxGcVGdmTh7KCKTHIuzZZioMjkVRBPeCgYPEtcCCUmPKSNiSQmOIsJOkd8ilUDafk9o3tr6rcqf6cWDsps9fyxa-PASYg39wBH_LYkLnK-rZSDFOFZ2ROj_FinO18a3CDmm"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-secondary mb-2">
                  <span className="material-symbols-outlined">hotel</span>
                  <span className="font-bold text-sm uppercase tracking-wider">Stay</span>
                </div>
                <p className="text-sm text-on-surface-variant">Curated Riads and modern hotels across all 6 host cities.</p>
              </div>
            </div>

            {/* Transport Card */}
            <div className="group overflow-hidden rounded-xl bg-surface-container shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="High-speed Al-Boraq train"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsl9tvWFwng1-3Kn1b-9HeT6jFwd8FjTE4RRdVCnL_ASoFudDwvBDhDNGRAdsqsJ8vlQvAl3vyyc7sSirTtO7A01HdUA8t_D7RfW_74BL5nchGCcgAdOZFp9hCxXmy8uBaW2ypwmMOHIYPRXzuCDLTCg5DJyBFAQzpBs8jFQiInIVFIlsD4IWu0BhmrtsE5hJIF4lnHMyr3aeZkQxOIeCVqY7OZ1eimxPnZ5wxtLN5zzyIQnXdppmrQRgfDX2LvEt9jHqn5Z383Xb9"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-tertiary mb-2">
                  <span className="material-symbols-outlined">directions_railway</span>
                  <span className="font-bold text-sm uppercase tracking-wider">Transport</span>
                </div>
                <p className="text-sm text-on-surface-variant">Inter-city connections via Al-Boraq high-speed rail.</p>
              </div>
            </div>

            {/* Activities Card */}
            <div className="group overflow-hidden rounded-xl bg-surface-container shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Atlas Mountains"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfSGa6nV66c5cdKOV4BLjbhvbxKA9ePk34f9cX2cKmYEWZcc6evbAEu8UaqeZflZQiyFoarGzpPo9DotoM5itpPkfl-4dFLzyyRYLjpnRQnP_C4cxD0o7kYRk_W0HKuQc7G2aqMam6nKf_owoVbaYs9BD3wrV-iGUR9Mudua4tZs7FM0yUe38rgQKMguANvAJi-99wvFjN3BOEIM4TlzzaD3ShJszAGY9a0X6shOs6tNCfYHalavpB0XD9LO4G_OEtUPBTCB3TWtb-"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-primary mb-2">
                  <span className="material-symbols-outlined">hiking</span>
                  <span className="font-bold text-sm uppercase tracking-wider">Activities</span>
                </div>
                <p className="text-sm text-on-surface-variant">From desert tours to Atlas hikes and coastal retreats.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-8 mt-28">
          <div className="bg-primary-container rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239e0418' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-6xl text-on-primary-container mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
              <h2 className="font-display font-black text-4xl md:text-5xl text-on-primary-container mb-4">
                Get personalized help to plan your trip
              </h2>
              <p className="text-on-primary-container/80 text-xl mb-10 max-w-2xl mx-auto">
                Talk to Horizon AI, your personal Moroccan guide, to build the perfect 2030 itinerary.
              </p>
              <button className="bg-on-primary-container text-primary font-bold py-5 px-10 rounded-full flex items-center space-x-3 mx-auto shadow-xl hover:scale-105 transition-transform duration-200">
                <span>Login to chat with AI assistant</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#f5e6d3] dark:bg-[#1a140d] py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between items-start gap-12 max-w-7xl mx-auto px-12 font-['Be_Vietnam_Pro'] text-sm tracking-wide">
          <div className="space-y-6">
            <div className="text-xl font-bold text-[#9e0418]">The Atlas Horizon</div>
            <p className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 max-w-xs">
              Celebrating the unity of football and the rich heritage of Morocco.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-4">
            <a className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 hover:text-[#0060a9] transition-colors duration-200" href="#">Sustainability</a>
            <a className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 hover:text-[#0060a9] transition-colors duration-200" href="#">Heritage</a>
            <a className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 hover:text-[#0060a9] transition-colors duration-200" href="#">Press</a>
            <a className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 hover:text-[#0060a9] transition-colors duration-200" href="#">Safety</a>
            <a className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 hover:text-[#0060a9] transition-colors duration-200" href="#">Contact</a>
          </div>
          <div className="flex flex-col items-start lg:items-end space-y-4">
            <div className="flex space-x-6">
              <button className="material-symbols-outlined text-[#9e0418] hover:scale-110 transition-transform">share</button>
              <button className="material-symbols-outlined text-[#9e0418] hover:scale-110 transition-transform">public</button>
            </div>
            <div className="text-[#221a0f]/60 dark:text-[#fff8f3]/60 text-right">
              © 2030 FIFA World Cup Morocco - The Atlas Horizon. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FAQ;