// pages/auth/Login.js
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { useTheme } from '../../context/ThemeContext';

const Login = () => {
  const { t } = useTranslation('common');
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [currentMonumentIndex, setCurrentMonumentIndex] = useState(0);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  // Rotation des monuments
  useEffect(() => {
    if (theme && theme.monuments && theme.monuments.length > 1) {
      const interval = setInterval(() => {
        setCurrentMonumentIndex((prev) => (prev + 1) % theme.monuments.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [theme]);

  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email: formData.email,
        password: formData.password
      });

      if (response.data.token) {
        // RÉCUPÉRER LES DONNÉES DU BACKEND
        const { 
          token, 
          nationalite, 
          onboardingCompleted, 
          currentStep, 
          role,
          message 
        } = response.data;
        
        // Sauvegarder le token
        sessionStorage.setItem('token', token);
        sessionStorage.setItem('userEmail', formData.email);
        
        // Sauvegarder la nationalité
        if (nationalite) {
          sessionStorage.setItem('userNationality', nationalite);
        }
        
        // Sauvegarder le rôle
        const userRole = role || (formData.email === 'admin@atlashorizon.ma' ? 'ADMIN' : 'USER');
        sessionStorage.setItem('userRole', userRole);
        
        // UTILISER LES DONNÉES DU BACKEND POUR L'ONBOARDING
        const isOnboardingCompleted = onboardingCompleted === true;
        const step = currentStep || 0;
        
        console.log('📊 Login response:', {
          onboardingCompleted: isOnboardingCompleted,
          currentStep: step,
          role: userRole,
          nationalite: nationalite
        });
        
        // 🔥 NOUVEAU: Vérifier s'il y a une redirection de réservation
        const from = location.state?.from;
        const bookingData = location.state?.bookingData;
        
        if (from && from.startsWith('/activity/')) {
          // Rediriger vers la page de réservation avec les données
          navigate(from + '/book', { state: bookingData });
        } 
        // Redirection basée sur le rôle et l'état d'onboarding
        else if (userRole === 'ADMIN') {
          navigate('/admin');
        } 
        else if (isOnboardingCompleted) {
          // ONBOARDING COMPLETÉ → REDIRIGER VERS MY-TRIP
          sessionStorage.setItem('step', 'completed');
          sessionStorage.setItem('onboardingCompleted', 'true');
          navigate('/my-trip');
        } 
        else {
          // ONBOARDING NON COMPLETÉ → REDIRIGER VERS LE STEP APPROPRIÉ
          sessionStorage.setItem('onboardingCompleted', 'false');
          
          if (step === 0 || step === 1) {
            sessionStorage.setItem('step', '1');
            navigate('/step1');
          } 
          else if (step === 2) {
            sessionStorage.setItem('step', '2');
            navigate('/step2');
          } 
          else if (step === 3) {
            sessionStorage.setItem('step', '3');
            navigate('/step3');
          } 
          else {
            sessionStorage.setItem('step', '1');
            navigate('/step1');
          }
        }
      } else {
        setError(t('login.error'));
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || t('login.error'));
    } finally {
      setLoading(false);
    }
  };

  // Si le thème n'est pas encore chargé, afficher un loader
  if (!theme) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const currentMonument = theme.monuments?.[currentMonumentIndex] || theme.monuments?.[0];
  const primaryColor = theme.colors.primary;
  const secondaryColor = theme.colors.secondary;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 overflow-hidden">
      
      {/* Fullscreen Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          src={currentMonument?.image} 
          alt={currentMonument?.name}
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 zellige-pattern"></div>
      </div>

      {/* Top Navigation */}
      <nav className="absolute top-0 left-0 w-full z-20 flex justify-between items-center px-6 py-6 lg:px-12">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 flex items-center justify-center rounded-lg shadow-lg"
            style={{ backgroundColor: primaryColor }}
          >
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-white">The Atlas Horizon</span>
        </div>
        
        <div className="group relative">
          <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white transition-all border border-white/20">
            <span className="material-symbols-outlined text-sm">language</span>
            <span className="text-sm font-medium">{theme.name}</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
        </div>
      </nav>

      {/* Main Login Canvas */}
      <main className="relative z-10 w-full max-w-md">
        <div className="backdrop-blur-xl bg-white/10 rounded-xl shadow-2xl p-8 md:p-12 space-y-8 border border-white/20">
          
          {/* Brand & Header */}
          <div className="text-center space-y-2">
            <h1 className="font-headline text-4xl font-extrabold text-white tracking-tight">Welcome Supporter</h1>
            <div className="flex items-center justify-center gap-2">
              <span className="h-[2px] w-8" style={{ backgroundColor: secondaryColor }}></span>
              <p className="font-headline text-xl font-bold uppercase tracking-widest" style={{ color: secondaryColor }}>
                {theme.name}
              </p>
              <span className="h-[2px] w-8" style={{ backgroundColor: secondaryColor }}></span>
            </div>
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="p-3 bg-red-500/20 backdrop-blur-sm rounded-lg text-red-200 text-sm text-center">
              {error}
            </div>
          )}
          {successMessage && (
            <div className="p-3 bg-green-500/20 backdrop-blur-sm rounded-lg text-green-200 text-sm text-center">
              {successMessage}
            </div>
          )}

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-xs font-bold text-white/70 uppercase tracking-tighter mb-1 ml-1">
                  Email Address
                </label>
                <div className="flex items-center bg-white/10 border-b-2 border-white/30 focus-within:border-white transition-colors px-3 py-3 rounded-t-lg">
                  <span className="material-symbols-outlined text-white/50 mr-3">mail</span>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-transparent border-none focus:ring-0 w-full text-white placeholder-white/40 font-medium outline-none" 
                    placeholder="supporter@atlas.com" 
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-xs font-bold text-white/70 uppercase tracking-tighter mb-1 ml-1">
                  Secure Password
                </label>
                <div className="flex items-center bg-white/10 border-b-2 border-white/30 focus-within:border-white transition-colors px-3 py-3 rounded-t-lg">
                  <span className="material-symbols-outlined text-white/50 mr-3">lock</span>
                  <input 
                    type="password" 
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="bg-transparent border-none focus:ring-0 w-full text-white placeholder-white/40 font-medium outline-none" 
                    placeholder="••••••••" 
                    required
                  />
                </div>
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between text-xs text-white/80 font-medium">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="rounded-sm bg-white/10 border-white/40 focus:ring-offset-0" 
                  style={{ accentColor: primaryColor }}
                />
                <span className="group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a href="#" className="hover:text-white transition-colors underline decoration-white/50 underline-offset-4">
                Forgot access?
              </a>
            </div>

            {/* Actions Buttons */}
            <div className="space-y-4 pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="w-full text-white font-headline font-bold py-4 rounded-md shadow-lg shadow-black/20 flex items-center justify-center gap-2 group transition-all active:scale-95"
                style={{ backgroundColor: primaryColor }}
                onMouseEnter={(e) => e.target.style.backgroundColor = secondaryColor}
                onMouseLeave={(e) => e.target.style.backgroundColor = primaryColor}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Logging in...
                  </>
                ) : (
                  <>
                    Login
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
              
              <div className="relative flex items-center justify-center py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <span className="relative px-4 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] bg-transparent">
                  Or join the journey
                </span>
              </div>
              
              <Link to="/signup">
                <button 
                  type="button"
                  className="w-full border-2 font-headline font-bold py-4 rounded-md transition-all active:scale-95"
                  style={{ borderColor: secondaryColor, color: secondaryColor }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = secondaryColor;
                    e.target.style.color = '#1a1a1a';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = secondaryColor;
                  }}
                >
                  Register
                </button>
              </Link>
            </div>
          </form>

          {/* Footer Links */}
          <div className="text-center">
            <p className="text-white/40 text-[10px] leading-relaxed">
              By entering, you agree to our <br/>
              <a href="#" className="text-white/60 hover:text-white underline underline-offset-2">Tournament Regulations</a> &amp; 
              <a href="#" className="text-white/60 hover:text-white underline underline-offset-2 ml-1">Privacy Policy</a>
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Elements */}
      <div className="hidden lg:block absolute bottom-12 right-12 text-white/20 pointer-events-none">
        <h2 className="font-headline text-9xl font-extrabold leading-none opacity-10">2030</h2>
        <p className="text-right font-headline text-2xl font-bold tracking-[0.5em] opacity-30 mt-[-1rem]">
          {theme.name.toUpperCase()}
        </p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 left-0 w-full flex justify-center px-6 pointer-events-none">
        <p className="text-white/40 text-[10px] font-medium tracking-wider">
          © 2030 FIFA WORLD CUP ATLAS HORIZON. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* Monument Indicator Dots */}
      {theme.monuments && theme.monuments.length > 1 && (
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {theme.monuments.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentMonumentIndex(idx)}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentMonumentIndex ? 'w-6 bg-white' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Login;