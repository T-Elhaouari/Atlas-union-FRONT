// hooks/useUserNationality.js
import { useState, useEffect } from 'react';
import axios from 'axios';

// Fonction pour décoder le token JWT
const decodeToken = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

export const useUserNationality = () => {
  const [nationality, setNationality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);
  const [updateTrigger, setUpdateTrigger] = useState(0); // 🔥 Ajouté

  // 🔥 Fonction pour forcer la mise à jour
  const refreshNationality = () => {
    setUpdateTrigger(prev => prev + 1);
  };

  const fetchUserData = async () => {
    const token = sessionStorage.getItem('token');
    const savedNationality = sessionStorage.getItem('userNationality');
    
    // Si la nationalité est déjà en sessionStorage, on l'utilise
    if (savedNationality) {
      setNationality(savedNationality);
      setUserData({ nationalite: savedNationality });
      setLoading(false);
      return;
    }

    // Sinon, on essaie de la récupérer depuis le token
    if (token) {
      try {
        // Décoder le token JWT pour extraire la nationalité
        const decodedToken = decodeToken(token);
        if (decodedToken && decodedToken.nationalite) {
          const userNationality = decodedToken.nationalite;
          setNationality(userNationality);
          setUserData({ nationalite: userNationality });
          sessionStorage.setItem('userNationality', userNationality);
          setLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error decoding token:', error);
      }

      // Si le token ne contient pas la nationalité, on appelle l'API
      try {
        const response = await axios.get('http://localhost:8080/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (response.data) {
          const userNationality = response.data.nationalite || response.data.nationality;
          setNationality(userNationality);
          setUserData(response.data);
          if (userNationality) {
            sessionStorage.setItem('userNationality', userNationality);
          }
        }
      } catch (error) {
        console.error('Error fetching user nationality:', error);
      }
    }
    
    setLoading(false);
  };

  useEffect(() => {
    fetchUserData();
  }, [updateTrigger]); // 🔥 Déclenché quand updateTrigger change

  // 🔥 Écouter les changements dans sessionStorage (pour les onglets)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'userNationality' && e.newValue) {
        setNationality(e.newValue);
        setUserData({ nationalite: e.newValue });
      }
      if (e.key === 'token') {
        refreshNationality(); // Recharger si le token change
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { nationality, loading, userData, refreshNationality }; // 🔥 Ajouté refreshNationality
};