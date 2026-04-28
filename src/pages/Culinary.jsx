// ./pages/Culinary.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Culinary = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('spices');

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/culinary', label: 'Culinary' }, 
    { path: '/activities', label: 'Activities' },
    { path: '/faq', label: 'Faq' },
  ];

  // Styles globaux pour la page
  const globalStyles = `
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    
    .zellige-pattern {
      background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15L30 0zm0 60l15-15-15-15-15 15 15 15zM0 30l15 15 15-15-15-15L0 30zm60 0l-15 15-15-15 15-15 15 15z' fill='%239e0418' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
    }

    .carousel-dot {
      transition: all 0.3s ease;
    }
  `;

  // Données groupées par catégorie (max 3 plats par section)
  const foodCategories = [
    {
      id: 'appetizers',
      title: 'Entrées de Prestige',
      subtitle: 'The Art of Beginnings',
      badgeColor: 'text-[#735c00]',
      position: 'left',
      items: [
        {
          id: 1,
          image: "/images/Food/PastillaPigeon.png",
          title: "Pastilla au Pigeon",
          description: "A delicate balance of sweet and savory. Layers of paper-thin warka pastry envelope slow-cooked pigeon, toasted almonds, and aromatic saffron. A testament to Fassi craftsmanship.",
        
        },
        {
          id: 2,
          image: "/images/Food/PastillaFruits.jpg",
          title: "Pastilla Fruits De Mer",
          description: "A Seafood Pastilla (or Bastilla al-Hout in Moroccan Arabic) is a traditional Moroccan savory pie, often considered the refined seafood alternative to the classic chicken and almond version.",
          
        },
        {
          id: 3,
          image: "/images/Food/mhinchaG.jpg",
          title: "M'hancha",
          description: "M'hancha is a traditional Moroccan masterpiece, often referred to as the Snake Pastry due to its iconic coiled shape. This delicate dessert features a rich, sweet almond paste (marzipan) flavored with aromatic cinnamon and orange blossom water. The filling is rolled inside paper-thin layers of crispy warqa or phyllo dough, brushed with melted butter, and baked until golden and crunchy.",
          
        }
      ]
    },
    {
      id: 'main-dishes',
      title: 'Plats Impériaux',
      subtitle: 'The Heart of the Feast',
      badgeColor: 'text-[#9e0418]',
      position: 'right',
      items: [
        {
          id: 1,
          image: "/images/Food/Tajine.png",
          title: "Tajine Viande Barkouk",
          description: "Slow-cooked lamb with prunes, almonds, and aromatic spices. Sweet and savory perfection in a traditional clay pot.",
          
        },
        {
          id: 2,
          image: "https://thumbs.dreamstime.com/b/chiche-kebab-marocain-d-agneau-73954356.jpg",
          title: "Méchoui de l'Atlas",
          description: "Slow-roasted over embers in earthen pits, the Atlas lamb is seasoned only with cumin and sea salt.",
          
        },
        {
          id: 3,
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp7HOCwPnYaDsYjbFvJAZ2RtTJQZ2LCbfoTPB1l_Z_0z75KUWQum3hrgSGdK_B3zcCMkrpVOxkxmt4hw4dSIa84amnVO4MRxN3Df6wz6XnCso4rK-V3bSAhpNVrPNjX5AwKaiGNzZ6Pglhoqx439iL61H2PfjFqwl9wvVloi56YaiUbuw9fWXoswy6pA6Jvej3TM6VFpKIuFhNrDNe5LsS0yu-ODyZ9Iu6FNQv5ptuy9-tO738JaSJ4ruCIeV_I7q6yzcccofLPKM",
          title: "Tanjia Marrakchia",
          description: "Born in the souks of Marrakech, this bachelor's stew is slow-cooked in the embers of the neighborhood hamman.",
          
        }
      ]
    },
    {
      id: 'soups',
      title: 'Rituels du Soir',
      subtitle: 'Warming Traditions',
      badgeColor: 'text-[#735c00]',
      position: 'left',
      items: [
        {
          id: 1,
          image: "https://thumbs.dreamstime.com/b/soupe-%C3%A0-harira-avec-le-chebakia-et-les-dates-72225243.jpg",
          title: "Harira & Chebakia",
          description: "A soul-warming tomato and lentil soup paired with honey-drenched sesame cookies. A marriage of textures.",
          
        },
        {
          id: 2,
          image: "/images/Food/bissara.jpg",
          title: "Bissara",
          description: "Creamy dried fava bean soup, topped with olive oil, cumin, and paprika. A humble yet flavorful winter warmer.",
         
        },
        {
          id: 3,
          image: "/images/Food/hessoua.jpg",
          title: "Hessoua Belboula",
          description: "Hssoua Belboula (or White Hssoua) is a traditional Moroccan creamy soup made from barley grits, milk, and olive oil, known for its comforting texture and nutritional value. Often served for breakfast, dinner, or during Ramadan, this nutritious soup is flavored with herbs like thyme and seasoned with cumin.",
          
        }
      ]
    }
  ];

  // Composant Carousel interne
  const CarouselSection = ({ category, isActive, onDotClick }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentItem = category.items[currentIndex];

    const goToSlide = (index) => {
      setCurrentIndex(index);
      if (onDotClick) onDotClick(category.id, index);
    };

    const nextSlide = () => {
      setCurrentIndex((prev) => (prev + 1) % category.items.length);
    };

    const prevSlide = () => {
      setCurrentIndex((prev) => (prev - 1 + category.items.length) % category.items.length);
    };

    return (
      <section className="max-w-screen-2xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {category.position === 'left' ? (
            <>
              {/* Image avec carousel */}
              <div className="md:col-span-7">
                <div className="relative group">
                  <div className="relative overflow-hidden rounded-xl shadow-2xl">
                    <img 
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.02]" 
                      alt={currentItem.title} 
                      src={currentItem.image}
                    />
                    
                    {/* Dots de navigation sur l'image */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                      {category.items.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => goToSlide(idx)}
                          className={`carousel-dot w-2 h-2 rounded-full transition-all ${
                            currentIndex === idx 
                              ? 'bg-white w-6' 
                              : 'bg-white/50 hover:bg-white/80'
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                    
                    {/* Flèches de navigation */}
                    <button
                      onClick={prevSlide}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label="Previous slide"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_left</span>
                    </button>
                    <button
                      onClick={nextSlide}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label="Next slide"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_right</span>
                    </button>
                    
                    {/* Indicateur de compteur */}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      {currentIndex + 1} / {category.items.length}
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#cba72f]/20 backdrop-blur-md rounded-full -z-10"></div>
                </div>
              </div>
              
              {/* Description à côté */}
              <div className="md:col-span-5">
                <div className="bg-[#fbecd9]/80 backdrop-blur-xl p-12 md:-ml-24 relative z-20 rounded-xl shadow-sm border border-[#efe0cd]/30">
                  <span className={`${category.badgeColor} font-headline font-bold text-sm tracking-widest uppercase mb-4 block`}>
                    {category.subtitle}
                  </span>
                  <h2 className="font-display text-4xl font-bold mb-4 text-[#221a0f] leading-tight">
                    {currentItem.title}
                  </h2>
                  <p className="text-[#5a403e] leading-relaxed mb-6">
                    {currentItem.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <span className="text-xs text-[#5a403e]/60">
                      {currentIndex + 1} of {category.items.length}
                    </span>
                  </div>
                  {currentItem.linkText && (
                    <a 
                      href="#" 
                      className="inline-flex items-center gap-2 text-[#9e0418] font-headline font-bold text-sm uppercase tracking-wider group mt-4"
                    >
                      {currentItem.linkText}
                      <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-2">
                        arrow_right_alt
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Description à côté (pour position right) */}
              <div className="md:col-span-5 order-2 md:order-1">
                <div className="bg-[#efe0cd]/80 backdrop-blur-xl p-12 md:-mr-24 relative z-20 rounded-xl shadow-sm border border-[#efe0cd]/30">
                  <span className={`${category.badgeColor} font-headline font-bold text-sm tracking-widest uppercase mb-4 block`}>
                    {category.subtitle}
                  </span>
                  <h2 className="font-display text-4xl font-bold mb-4 text-[#221a0f] leading-tight">
                    {currentItem.title}
                  </h2>
                  <p className="text-[#5a403e] leading-relaxed mb-6">
                    {currentItem.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <span className="text-xs text-[#5a403e]/60">
                      {currentIndex + 1} of {category.items.length}
                    </span>
                  </div>
                  {currentItem.linkText && (
                    <button className="text-[#735c00] font-headline font-bold text-sm uppercase tracking-wider flex items-center gap-2 mt-4 group">
                      {currentItem.linkText}
                      <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                        restaurant
                      </span>
                    </button>
                  )}
                </div>
              </div>
              
              {/* Image avec carousel */}
              <div className="md:col-span-7 order-1 md:order-2">
                <div className="relative group">
                  <div className="relative overflow-hidden rounded-xl shadow-2xl">
                    <img 
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.02]" 
                      alt={currentItem.title} 
                      src={currentItem.image}
                    />
                    
                    {/* Dots de navigation sur l'image */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                      {category.items.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => goToSlide(idx)}
                          className={`carousel-dot w-2 h-2 rounded-full transition-all ${
                            currentIndex === idx 
                              ? 'bg-white w-6' 
                              : 'bg-white/50 hover:bg-white/80'
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                    
                    {/* Flèches de navigation */}
                    <button
                      onClick={prevSlide}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label="Previous slide"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_left</span>
                    </button>
                    <button
                      onClick={nextSlide}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label="Next slide"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_right</span>
                    </button>
                    
                    {/* Indicateur de compteur */}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      {currentIndex + 1} / {category.items.length}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    );
  };

  // Composant PastryCard
  const PastryCard = ({ image, title, subtitle, description }) => {
    return (
      <div className="group">
        <div className="overflow-hidden rounded-xl mb-6 shadow-lg bg-[#fff8f3]">
          <img 
            className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110" 
            alt={title} 
            src={image}
          />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#221a0f] mb-2">{title}</h3>
        <p className="text-sm text-[#5a403e] font-light tracking-wide uppercase mb-4">{subtitle}</p>
        <p className="text-[#5a403e] text-sm leading-relaxed">{description}</p>
      </div>
    );
  };

  return (
    <div className="bg-[#fff8f3] text-[#221a0f] font-body selection:bg-[#ffdad7] selection:text-[#410004] overflow-x-hidden zellige-pattern">
      <style>{globalStyles}</style>
      
      {/* Navbar */}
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
          <button className="relative p-2 hover:bg-stone-100/50 rounded-lg transition-all">
            
          </button>
        </div>
      </nav>
      
      {/* Hero Section */}
      <header className="relative h-[600px] md:h-[921px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            alt="luxury close-up of steaming Moroccan royal couscous" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsEBcqO2TdSFH37JRyDac2GJisJ5lr-x5FLVpytpuzOal-LGSzCgcB_da1xprqlwLJiMP7UK3kSL3MQ9KERjMLCSWlQuyMmnaN2Hxe6ffBZSlEzssejLD6rDUYaLXqMMfjXpj09ybvsq8G07VTQdlf0XaWcK8NzhtlIcvBeYLMCMPHi4MApJIiI2b8BeMHlpxahc5qk3dR_nPD3pHWiRuJAoFavb4eFbZ_BU6SSLaSBIUE09s0dkgZUjkxsUvZJPq7I0-zVUpp0Lo"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f3] via-transparent to-black/20"></div>
        </div>
        
        <div className="relative z-10 max-w-screen-2xl mx-auto px-8 w-full mt-24">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-4 mb-6 border border-[#9e0418] text-[#9e0418] font-headline uppercase tracking-[0.3em] text-xs font-bold">
              The Modern Artisan
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-black text-[#221a0f] mb-6 leading-none">
              L'Art Culinaire de l'Atlas
            </h1>
            <p className="font-body text-lg md:text-xl text-[#5a403e] max-w-xl mb-10 leading-relaxed">
              Experience the heritage of Morocco through an editorial lens. From the scorched earth of the desert to the imperial kitchens, we celebrate the artisans of taste.
            </p>
            <div className="flex gap-4">
              <button className="bg-[#9e0418] text-white px-8 py-4 font-headline uppercase tracking-widest text-sm font-bold rounded-md hover:bg-[#c1272d] transition-all flex items-center gap-2">
                Discover the Menu
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="space-y-40 mt-40">
        {foodCategories.map((category) => (
          <CarouselSection key={category.id} category={category} />
        ))}
        
        {/* Section Douceurs de l'Atlas */}
        <section className="py-24 bg-[#fbecd9] relative">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="font-display text-5xl font-black text-[#221a0f] mb-4">
                Douceurs de l'Atlas
              </h2>
              <div className="w-24 h-1 bg-[#9e0418] mx-auto mb-6"></div>
              <p className="font-body text-[#5a403e] max-w-xl mx-auto">
                The delicate final note of the artisan's journey, where almond, honey, and orange blossom water converge.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Vous pouvez aussi transformer cette section en carrousel si besoin */}
              <PastryCard 
                image="images/Food/Cornes de Gazelle.jpg"
                title="Cornes de Gazelle"
                subtitle="Almond & Orange Blossom"
                description="The most iconic of all Moroccan pastries, requiring nimble fingers to shape the delicate crescent."
              />
              <PastryCard 
                image="images/Food/mhincha.jpg"
                title="M'hancha"
                subtitle="Spiced Almond Serpent"
                description="Named after the snake for its coiled form, this rich pastry offers a satisfying crunch of phyllo and honey."
              />
              <PastryCard 
                image="images/Food/briwat.jpg"
                title="Briouates"
                subtitle="Honey-Glazed Triangles"
                description="Golden triangles of crispy pastry filled with almond paste and deep-fried before being soaked in pure honey."
              />
            </div>
          </div>
        </section>
      </main>
       {/* Footer */}
      <footer className="bg-[#1a140b] w-full mt-20 border-t border-[#735c00]/20 flex flex-col md:flex-row justify-between items-center px-12 py-16 gap-8 pb-32 md:pb-16">
        <div className="text-xl font-['Epilogue'] text-[#f5e6d3] font-black uppercase">
          The Atlas Horizon
        </div>
        <div className="font-['Be_Vietnam_Pro'] text-xs font-light text-[#f5e6d3]/60 text-center md:text-left">
          © 2030 The Atlas Horizon. All rights reserved. Moroccan Hospitality Meets Global Excellence.
        </div>
        <div className="flex gap-4 font-['Be_Vietnam_Pro'] text-xs font-light flex-wrap justify-center">
          <Link to="/privacy" className="text-[#f5e6d3]/60 hover:text-[#c1272d] transition-colors">Privacy Policy</Link>
          <Link to="/partner" className="text-[#f5e6d3]/60 hover:text-[#c1272d] transition-colors">Partner with Us</Link>
          <Link to="/guides" className="text-[#f5e6d3] underline hover:text-[#c1272d] transition-colors">Travel Guides</Link>
          <Link to="/contact" className="text-[#f5e6d3]/60 hover:text-[#c1272d] transition-colors">Contact Support</Link>
        </div>
      </footer>
    </div>
  );
};

export default Culinary;