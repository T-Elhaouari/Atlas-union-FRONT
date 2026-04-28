// src/pages/auth/AdminLogin.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email: formData.email,
        password: formData.password
      })

      if (response.data.token) {
        const { token, role } = response.data
        
        // Check if user is admin
        const userRole = role || (formData.email === 'admin@atlashorizon.ma' ? 'ADMIN' : 'USER')
        
        if (userRole !== 'ADMIN') {
          setError('Unauthorized access. This page is reserved for administrators.')
          setLoading(false)
          return
        }

        // Store information
        sessionStorage.setItem('token', token)
        sessionStorage.setItem('userEmail', formData.email)
        sessionStorage.setItem('userRole', userRole)
        
        // Redirect to admin dashboard
        navigate('/admin')
      } else {
        setError('Invalid credentials')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError(err.response?.data?.message || 'Connection error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-background font-body text-on-background selection:bg-primary selection:text-white min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-50 bg-[#fff8f3]/70 backdrop-blur-xl px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black text-primary uppercase tracking-widest font-headline">
          THE ATLAS HORIZON
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer">language</span>
          <span className="material-symbols-outlined text-primary cursor-pointer">help_outline</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center pt-20 px-4 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-surface-container-high rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-tertiary-container/20 rounded-full blur-[100px] opacity-40"></div>
          <div className="zellige-pattern absolute inset-0"></div>
        </div>

        {/* Login Container */}
        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-12 items-center">
          {/* Left Side: Immersive Brand Visual */}
          <div className="hidden md:block md:col-span-6 lg:col-span-7 relative">
            <div className="relative group">
              <img 
                className="w-full aspect-[4/5] object-cover rounded-xl shadow-[0_32px_48px_rgba(34,26,15,0.06)] transform -rotate-2 group-hover:rotate-0 transition-transform duration-700" 
                alt="Modern architectural stadium design" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBceu7Dh9ULAmOxngEZIW5SZiqXuo6miyM_KA5OoHSBMn6enPaQT4h3sEQnN-2udVsSxHWbhYAR63QeymWsfyFsW6vOjRgwlN66R4l8zjyE0CiZy2L8sN3zwwhnt0u5nzcapxH4OrGF9gGsXIH-Tqsnpp2dG6fAPHvcnWxcewRL_ws6T2DEeNss6GYA0IpMgOcLfYy9z39RFWcFl9HeOUxdiRjIpgbOVQyd3J3ay6zY9mIexodtmXVqgjpSyruBzh452JQyjdwi6iGg"
              />
              <div className="absolute -bottom-10 -right-10 bg-surface p-8 max-w-xs shadow-xl rounded-lg hidden lg:block border-l-4 border-primary">
                <p className="font-headline text-2xl font-bold leading-tight mb-2">Administrator Space</p>
                <p className="text-sm text-on-surface-variant leading-relaxed">Access complete management of activities, cities, matches, and platform statistics.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Admin Login Form */}
          <div className="md:col-span-6 lg:col-span-5 w-full">
            <div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-[0_32px_48px_rgba(34,26,15,0.06)] relative overflow-hidden">
              {/* Subtle pattern overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[120px] text-primary">admin_panel_settings</span>
              </div>

              <div className="mb-10">
                <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-bold uppercase tracking-wider mb-4">
                  Administrator Access
                </div>
                <h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface mb-2">
                  Admin Login
                </h1>
                <p className="text-on-surface-variant font-medium">
                  Manage The Atlas Horizon Morocco 2030 infrastructure.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest font-bold text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">alternate_email</span> 
                    Administrator Email
                  </label>
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all duration-300 py-3 px-0 text-on-surface font-body" 
                    type="email" 
                    name="email"
                    placeholder="admin@atlashorizon.ma" 
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-xs uppercase tracking-widest font-bold text-on-surface-variant flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">lock</span> 
                      Password
                    </label>
                    <a href="#" className="text-xs font-bold text-primary hover:underline transition-all">Forgot password?</a>
                  </div>
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all duration-300 py-3 px-0 text-on-surface font-body" 
                    type="password" 
                    name="password"
                    placeholder="••••••••" 
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-3">
                  <input 
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary transition-all" 
                    type="checkbox" 
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    id="remember"
                  />
                  <label className="text-sm font-medium text-on-surface-variant cursor-pointer" htmlFor="remember">
                    Remember me
                  </label>
                </div>

                {/* CTA Button */}
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-4 rounded-md font-bold text-lg shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      Login
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-10">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full h-[1px] bg-surface-container-high"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest bg-surface-container-lowest px-4 font-bold text-on-surface-variant/40">
                  Secure Access
                </div>
              </div>

              {/* Admin Info */}
              <div className="text-center text-xs text-on-surface-variant/60">
                <p>⚠️ This page is reserved for authorized administrators only.</p>
                <p className="mt-1">Any unauthorized access attempt will be logged.</p>
              </div>

              {/* Back to Home */}
              <div className="mt-6 text-center">
                <a href="/" className="text-primary hover:underline text-sm flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Back to site
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      
    </div>
  )
}

export default AdminLogin