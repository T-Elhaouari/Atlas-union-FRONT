// App.jsx - CORRECTION : changer /Admin en /admin
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Home from './pages/Home';
import Matches from './pages/Matches';
import MyTrip from './pages/MyTrip';
import FAQ from './pages/FAQ';


import Admin from './pages/Admin/Admin';
import Activites from './pages/admin/Activites'
import Activities from './pages/ActivititesHome'
import ActivityDetail from './pages/ActivityDetail'
import BookingPage from './pages/BookingPage'

import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

import CasablancaPage from './pages/Cities/CasablancaPage';
import MarrakechPage from './pages/Cities/MarrakechPage';
import TangierPage from './pages/Cities/TangierPage';
import RabatPage from './pages/Cities/RabatPage';
import AgadirPage from './pages/Cities/AgadirPage';
import FesPage from './pages/Cities/FesPage';

import Step1Planning from './pages/supporteur/Step1Planning';
import Step2Planning from './pages/supporteur/Step2Planning';
import Step3Planning from './pages/supporteur/Step3Planning';

import Culinary from './pages/Culinary';

// ✅ PAGES ADMIN
import MatchesPage from './pages/Admin/MatchesPage';
import VillesPage from './pages/Admin/VillesPage';
import StadesPage from './pages/Admin/StadesPage';
import StatsPage from './pages/Admin/StatsPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminLogin from './pages/Admin/AdminLogin'

// ✅ THEME CONTEXT
import { ThemeProvider } from './context/ThemeContext';

// Composant qui utilise useLocation
function AppContent() {
  const location = useLocation();

  // ✅ Routes où la navbar doit s'afficher
  const routesWithNavbar = ['/', '/faq', '/culinary', '/activities'];
  
  // ✅ Vérifier si la route actuelle est dans la liste
  const showNavbar = routesWithNavbar.includes(location.pathname);
  
  // ✅ Calculer le padding-top seulement si la navbar est affichée
  const shouldAddPadding = showNavbar;
  
  // ❌ Ne plus afficher le footer du tout
  const showFooter = false;

  return (
    <div className="min-h-screen bg-surface">
      {showNavbar && <Navbar />}
      
      <main className={shouldAddPadding ? "pt-20" : ""}>
        <Routes>
          {/* MAIN PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/activity/:id/book" element={<BookingPage />} />
          <Route path="/my-trip" element={<MyTrip />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/culinary" element={<Culinary />} />
          <Route path="/faq" element={<FAQ />} />

           {/* CITY PAGES - CORRECTED (no duplicate) */}
          <Route path="/Cities/casablanca" element={<CasablancaPage />} />
          <Route path="/Cities/marrakech" element={<MarrakechPage />} />
          <Route path="/Cities/tangier" element={<TangierPage />} />
          <Route path="/Cities/rabat" element={<RabatPage />} />
          <Route path="/Cities/agadir" element={<AgadirPage />} />
          <Route path="/Cities/fes" element={<FesPage />} />

          {/* SUPPORTER FLOW */}
          <Route path="/step1" element={<Step1Planning />} />
          <Route path="/step2" element={<Step2Planning />} />
          <Route path="/step3" element={<Step3Planning />} />

          {/* ADMIN ROUTES avec outlet - 🔥 CHANGER /Admin en /admin */}
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />}>
            <Route index element={<AdminDashboard />} />
            <Route path="activites" element={<Activites />} />
            <Route path="matches" element={<MatchesPage />} />
            <Route path="villes" element={<VillesPage />} />
            <Route path="stades" element={<StadesPage />} />
            <Route path="stats" element={<StatsPage />} />
          </Route>
        </Routes>
      </main>

      {showFooter && <Footer />}
    </div>
  );
}

// App principal avec BrowserRouter
function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;