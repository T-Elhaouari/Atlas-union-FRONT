import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/culinary', label: 'Culinary' }, 
    { path: '/activities', label: 'Activities' },
    { path: '/faq', label: 'Faq' },
  ]

  return (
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
  )
}

export default Navbar