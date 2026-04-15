import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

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

      console.log('Connexion réussie:', response.data);

      if (response.data.token) {
        // ✅ stock token
        localStorage.setItem('token', response.data.token);

        // ✅ stock user minimal
        localStorage.setItem('user', JSON.stringify({
          email: formData.email
        }));

        // ✅ IMPORTANT: reset onboarding state
        localStorage.setItem('step', '1');

        // 🔥 REDIRECTION VERS STEP 1
        navigate('/step1');
      }

    } catch (err) {
      console.error('Erreur:', err);
      setError(err.response?.data?.message || 'Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-body text-on-background">

      {/* HEADER (inchangé) */}
      <header className="fixed top-0 w-full z-50 bg-[#fff8f3]/70 backdrop-blur-xl px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black text-primary uppercase tracking-widest font-headline">
          THE ATLAS HORIZON
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer">language</span>
          <span className="material-symbols-outlined text-primary cursor-pointer">help_outline</span>
        </div>
      </header>

      {/* MAIN (INCHANGÉ DESIGN) */}
      <main className="flex-grow flex items-center justify-center pt-20 px-4 relative overflow-hidden">

        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-surface-container-high rounded-full blur-[120px] opacity-50" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-tertiary-container/20 rounded-full blur-[100px] opacity-40" />
        </div>

        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-12 items-center">

          {/* IMAGE */}
          <div className="hidden md:block md:col-span-6 lg:col-span-7 relative">
            <div className="relative group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBceu7Dh9ULAmOxngEZIW5SZiqXuo6miyM_KA5OoHSBMn6enPaQT4h3sEQnN-2udVsSxHWbhYAR63QeymWsfyFsW6vOjRgwlN66R4l8zjyE0CiZy2L8sN3zwwhnt0u5nzcapxH4OrGF9gGsXIH-Tqsnpp2dG6fAPHvcnWxcewRL_ws6T2DEeNss6GYA0IpMgOcLfYy9z39RFWcFl9HeOUxdiRjIpgbOVQyd3J3ay6zY9mIexodtmXVqgjpSyruBzh452JQyjdwi6iGg"
                className="w-full aspect-[4/5] object-cover rounded-xl"
                alt=""
              />
            </div>
          </div>

          {/* FORM */}
          <div className="md:col-span-6 lg:col-span-5 w-full">

            <div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl">

              <h1 className="text-3xl font-bold mb-6">
                Connexion
              </h1>

              {error && (
                <div className="mb-4 text-red-600">{error}</div>
              )}

              {successMessage && (
                <div className="mb-4 text-green-600">{successMessage}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">

                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border-b p-3"
                  required
                />

                <input
                  type="password"
                  placeholder="Mot de passe"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full border-b p-3"
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-3 rounded"
                >
                  {loading ? "Connexion..." : "Se connecter"}
                </button>

              </form>

              <p className="mt-6 text-sm">
                Pas de compte ? <Link to="/signup" className="text-primary">S'inscrire</Link>
              </p>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;