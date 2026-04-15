import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Home from './pages/Home'
import Matches from './pages/Matches'
import MyTrip from './pages/MyTrip'
import Cities from './pages/Cities'
import Admin from './pages/Admin'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'

import Step1Planning from './pages/supporteur/Step1Planning'
import Step2Planning from './pages/supporteur/Step2Planning'
import Step3Planning from './pages/supporteur/Step3Planning'

function App() {
  const location = useLocation()

  // ✅ afficher navbar/footer seulement sur "/"
  const showLayout = location.pathname === '/'

  return (
    <div className="min-h-screen bg-surface">

      {showLayout && <Navbar />}

      <main className={showLayout ? "pt-20" : ""}>
        <Routes>

          {/* MAIN PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/my-trip" element={<MyTrip />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* SUPPORTER FLOW */}
          <Route path="/step1" element={<Step1Planning />} />
          <Route path="/step2" element={<Step2Planning />} />
          <Route path="/step3" element={<Step3Planning />} />

        </Routes>
      </main>

      {showLayout && <Footer />}

    </div>
  )
}

export default App