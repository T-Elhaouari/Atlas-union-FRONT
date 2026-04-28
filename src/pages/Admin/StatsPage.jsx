// StatsPage.jsx - Version ultra simple
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import axios from 'axios'

const StatsPage = () => {
  const { setErrorMessage } = useOutletContext()
  const [totalUsers, setTotalUsers] = useState(0)
  const [loading, setLoading] = useState(true)

  const getToken = () => sessionStorage.getItem('token')

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    setLoading(true)
    try {
      const token = getToken()
      
      // Récupérer le nombre total d'utilisateurs
      const response = await axios.get(`http://localhost:8080/api/admin/statistiques`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      
      setTotalUsers(response.data.totalUsers || 0)
      
    } catch (error) {
      console.error('Erreur:', error)
      setErrorMessage('Erreur lors du chargement des statistiques')
      // Données mockées si erreur
      setTotalUsers(1247)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-on-surface-variant">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface">
          Statistics
        </h1>
        <p className="text-on-surface-variant mt-2">Platform usage overview</p>
      </div>

      {/* Total Users Card */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-12 shadow-xl">
        <div className="text-center">
          <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
            Total Registered Users
          </p>
          <p className="text-white text-7xl font-headline font-extrabold">
            {totalUsers.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default StatsPage