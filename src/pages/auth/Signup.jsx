import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTheme } from '../../context/ThemeContext'; // 🔥 Ajouté

const Signup = () => {
  const navigate = useNavigate();
  const { updateTheme } = useTheme(); // 🔥 Ajouté - récupérer updateTheme
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    motDePasse: '',
    nationalite: '',
    langueParlee: 'fr',
    numeroPasseport: '',
    pays: ''
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Required fields validation
    if (!formData.prenom || !formData.nom || !formData.email || !formData.motDePasse || !formData.nationalite) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (!acceptTerms) {
      setError('Please accept the terms of use');
      setLoading(false);
      return;
    }

    try {
      let response;
      
      const registerData = {
        prenom: formData.prenom,
        nom: formData.nom,
        email: formData.email,
        motDePasse: formData.motDePasse,
        nationalite: formData.nationalite,
        langueParlee: formData.langueParlee,
        numeroPasseport: formData.numeroPasseport,
        pays: formData.pays
      };
      
      if (uploadedFile) {
        const formDataToSend = new FormData();
        formDataToSend.append('data', JSON.stringify(registerData));
        formDataToSend.append('document', uploadedFile);

        response = await axios.post('http://localhost:8080/api/auth/register-with-file', formDataToSend, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      } else {
        response = await axios.post('http://localhost:8080/api/auth/register', registerData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
      }

      console.log('Registration response:', response.data);
      
      if (response.data.token) {
        // Stocker les données dans sessionStorage
        sessionStorage.setItem('token', response.data.token);
        sessionStorage.setItem('userEmail', response.data.email || formData.email);
        sessionStorage.setItem('userRole', response.data.role || 'USER');
        sessionStorage.setItem('userNationality', formData.nationalite); // 🔥 Stocker la nationalité
        
        // 🔥 FORCER LA MISE À JOUR DU THÈME IMMÉDIATEMENT
        if (updateTheme) {
          updateTheme(); // Met à jour le thème avant la redirection
        }
        
        setSuccess('Registration successful! Redirecting to login page...');
        
        // Rediriger vers login après 2 secondes
        setTimeout(() => {
          navigate('/login', { 
            state: { 
              message: 'Registration successful! Please log in with your credentials.',
              email: formData.email,
              nationality: formData.nationalite
            } 
          });
        }, 2000);
      } else {
        setSuccess('Registration successful! Redirecting to login page...');
        
        // 🔥 Même chose si pas de token mais succès
        sessionStorage.setItem('userNationality', formData.nationalite);
        if (updateTheme) {
          updateTheme();
        }
        
        setTimeout(() => {
          navigate('/login', { 
            state: { 
              message: 'Registration successful! Please log in with your credentials.',
              email: formData.email,
              nationality: formData.nationalite
            } 
          });
        }, 2000);
      }
      
    } catch (err) {
      console.error('Detailed error:', err);
      console.error('Error response:', err.response?.data);
      
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.code === 'ERR_NETWORK') {
        setError('❌ Unable to contact server. Make sure the backend is running on http://localhost:8080');
      } else {
        setError('Registration error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      
      if (!validTypes.includes(file.type)) {
        setError('Unsupported file format. Use PDF, JPG or PNG.');
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        setError('File must not exceed 10MB');
        return;
      }
      
      setUploadedFile(file);
      setError('');
      console.log('File selected:', file.name, file.type, file.size);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden font-body bg-surface">
      {/* Left section - Hero */}
      <div className="hidden md:flex md:w-5/12 lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-red-700 to-red-900 items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 px-16 text-white">
          <span className="font-bold text-2xl uppercase tracking-widest mb-4 block">
            The Atlas Horizon
          </span>
          <h1 className="font-bold text-5xl lg:text-7xl leading-tight mb-8">
            The World<br />Meets Here.
          </h1>
          <p className="text-xl max-w-md leading-relaxed opacity-90">
            Sign up to experience the exclusive FIFA World Cup 2030 in Morocco.
          </p>
          
          {/* Stats */}
          <div className="mt-12 flex gap-8">
            <div>
              <div className="text-3xl font-bold">12</div>
              <div className="text-sm opacity-80">Host Cities</div>
            </div>
            <div>
              <div className="text-3xl font-bold">64</div>
              <div className="text-sm opacity-80">Matches</div>
            </div>
            <div>
              <div className="text-3xl font-bold">2M+</div>
              <div className="text-sm opacity-80">Tickets</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right section - Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-16 relative bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-xl relative z-10">
          <div className="mb-10">
            <h2 className="font-bold text-3xl md:text-4xl text-red-700 tracking-tight mb-2">
              Create an account
            </h2>
            <p className="text-gray-600">
              Join the adventure of the 2030 World Cup in Morocco.
            </p>
          </div>

          {/* Messages */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border-l-4 border-red-500 flex items-start gap-3">
              <span className="text-xl">⚠️</span>
              <p className="flex-1">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border-l-4 border-green-500 flex items-start gap-3">
              <span className="text-xl"></span>
              <p className="flex-1">{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First Name and Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  
                  required
                />
              </div>
            </div>

            {/* Email and Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={formData.motDePasse}
                  onChange={(e) => setFormData({ ...formData, motDePasse: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Nationality, Country and Language */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Nationality *
                </label>
                <select
                  value={formData.nationalite}
                  onChange={(e) => setFormData({ ...formData, nationalite: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  required
                >
                  <option value="">Select</option>
                  <option value="MA">🇲🇦 Morocco</option>
                  <option value="ES">🇪🇸 Spain</option>
                  <option value="PT">🇵🇹 Portugal</option>
                  <option value="AR">🇦🇷 Argentina</option>
                  <option value="UY">🇺🇾 Uruguay</option>
                 
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Country of Origin *
                </label>
                <select
                  value={formData.pays}
                  onChange={(e) => setFormData({ ...formData, pays: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  required
                >
                   <option value="">Select</option>
                  <option value="MA">🇲🇦 Morocco</option>
                  <option value="ES">🇪🇸 Spain</option>
                  <option value="PT">🇵🇹 Portugal</option>
                  <option value="AR">🇦🇷 Argentina</option>
                  <option value="UY">🇺🇾 Uruguay</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Spoken Language
                </label>
                <select
                  value={formData.langueParlee}
                  onChange={(e) => setFormData({ ...formData, langueParlee: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                >
                  <option value="fr">🇫🇷 French</option>
                  <option value="ar">🇲🇦 Arabic (العربية)</option>
                  <option value="en">🇬🇧 English</option>
                  <option value="es">🇪🇸 Spanish</option>
                  <option value="pt">🇵🇹 Portuguese</option>
                </select>
              </div>
            </div>

            {/* Passport Number */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                Passport Number
              </label>
              <input
                type="text"
                value={formData.numeroPasseport}
                onChange={(e) => setFormData({ ...formData, numeroPasseport: e.target.value })}
                className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                placeholder="Ex: AB123456"
              />
            </div>

            {/* Document Upload */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                Identity Document (Morocco e-Visa EVM)
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
                />
                {uploadedFile && (
                  <p className="mt-2 text-sm text-green-600 flex items-center gap-2">
                    ✓ File selected: {uploadedFile.name}
                  </p>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Accepted formats: PDF, JPG, PNG (Max 10MB)
              </p>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-red-600 focus:ring-red-500"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
                I accept the <span className="text-red-600 font-semibold">Terms of Use</span> and the{' '}
                <span className="text-red-600 font-semibold">Privacy Policy</span>.
              </label>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white py-5 rounded-md font-bold text-lg uppercase tracking-widest shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Registering...
                </>
              ) : (
                <>
                  Create an account
                  <span className="text-xl">→</span>
                </>
              )}
            </button>
          </form>

          {/* Link to login */}
          <div className="mt-10 text-center">
            <p className="text-gray-600">
              Already a Horizon member?{' '}
              <Link to="/login" className="text-red-600 font-bold hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;