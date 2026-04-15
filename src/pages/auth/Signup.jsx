import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const navigate = useNavigate();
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
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validation des champs obligatoires
    if (!formData.prenom || !formData.nom || !formData.email || !formData.motDePasse || !formData.nationalite) {
      setError('Veuillez remplir tous les champs obligatoires');
      setLoading(false);
      return;
    }

    if (!acceptTerms) {
      setError('Veuillez accepter les conditions d\'utilisation');
      setLoading(false);
      return;
    }

    try {
      let response;
      
      // Si un fichier est uploadé, utiliser l'endpoint multipart
      if (uploadedFile) {
        const formDataToSend = new FormData();
        
        // Préparer les données JSON
        const registerData = {
          prenom: formData.prenom,
          nom: formData.nom,
          email: formData.email,
          motDePasse: formData.motDePasse,
          nationalite: formData.nationalite,
          langueParlee: formData.langueParlee,
          numeroPasseport: formData.numeroPasseport
        };
        
        // Ajouter les données comme string JSON
        formDataToSend.append('data', JSON.stringify(registerData));
        
        // Ajouter le fichier
        formDataToSend.append('document', uploadedFile);

        console.log('Envoi avec fichier...');
        console.log('Données:', registerData);
        console.log('Fichier:', uploadedFile.name);

        response = await axios.post('http://localhost:8080/api/auth/register-with-file', formDataToSend, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      } else {
        // Sinon, utiliser l'endpoint JSON
        const registerData = {
          prenom: formData.prenom,
          nom: formData.nom,
          email: formData.email,
          motDePasse: formData.motDePasse,
          nationalite: formData.nationalite,
          langueParlee: formData.langueParlee,
          numeroPasseport: formData.numeroPasseport
        };

        console.log('Envoi sans fichier...');
        console.log('Données:', registerData);

        response = await axios.post('http://localhost:8080/api/auth/register', registerData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
      }

      console.log('Réponse:', response.data);
      
      if (response.data.token) {
        setSuccess('Inscription réussie ! Redirection vers la page de connexion...');
        setTimeout(() => {
          navigate('/login', { 
            state: { message: 'Inscription réussie ! Veuillez vous connecter.' } 
          });
        }, 2000);
      }
      
    } catch (err) {
      console.error('Erreur détaillée:', err);
      console.error('Réponse erreur:', err.response?.data);
      
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Erreur lors de l\'inscription. Vérifiez que le backend est démarré.');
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
        setError('Format de fichier non supporté. Utilisez PDF, JPG ou PNG.');
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        setError('Le fichier ne doit pas dépasser 10MB');
        return;
      }
      
      setUploadedFile(file);
      setError('');
      console.log('Fichier sélectionné:', file.name, file.type, file.size);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden font-body bg-surface">
      {/* Section gauche */}
      <div className="hidden md:flex md:w-5/12 lg:w-1/2 relative overflow-hidden bg-red-700 items-center justify-center">
        <div className="relative z-10 px-16 text-white">
          <span className="font-bold text-2xl uppercase tracking-widest mb-4 block">
            The Atlas Horizon
          </span>
          <h1 className="font-bold text-5xl lg:text-7xl leading-tight mb-8">
            Le Monde se<br />Rencontre ici.
          </h1>
          <p className="text-xl max-w-md leading-relaxed opacity-90">
            Inscrivez-vous pour vivre l'expérience exclusive de la Coupe du Monde FIFA 2030 au Maroc.
          </p>
        </div>
      </div>

      {/* Section droite - Formulaire */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-16 relative bg-gray-50">
        <div className="w-full max-w-xl relative z-10">
          <div className="mb-10">
            <h2 className="font-bold text-3xl md:text-4xl text-red-700 tracking-tight mb-2">
              Inscription - Maroc 2030
            </h2>
            <p className="text-gray-600">
              Rejoignez l'artisanat du football mondial.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg border-l-4 border-red-500">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg border-l-4 border-green-500">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  placeholder="Ex: Yassine"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  placeholder="Ex: Bounou"
                  required
                />
              </div>
            </div>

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
                  placeholder="votre@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Mot de passe *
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Nationalité *
                </label>
                <select
                  value={formData.nationalite}
                  onChange={(e) => setFormData({ ...formData, nationalite: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                  required
                >
                  <option value="">Sélectionnez votre pays</option>
                  <option value="MA">Maroc</option>
                  <option value="FR">France</option>
                  <option value="ES">Espagne</option>
                  <option value="PT">Portugal</option>
                  <option value="AR">Argentine</option>
                  <option value="BR">Brésil</option>
                  <option value="UK">Royaume-Uni</option>
                  <option value="US">États-Unis</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                  Langue parlée
                </label>
                <select
                  value={formData.langueParlee}
                  onChange={(e) => setFormData({ ...formData, langueParlee: e.target.value })}
                  className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                >
                  <option value="fr">Français</option>
                  <option value="ar">Arabe (العربية)</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                Numéro de passeport
              </label>
              <input
                type="text"
                value={formData.numeroPasseport}
                onChange={(e) => setFormData({ ...formData, numeroPasseport: e.target.value })}
                className="w-full bg-white border-0 border-b-2 border-gray-300 focus:border-red-500 focus:ring-0 py-3 px-0 transition-all"
                placeholder="Ex: AB123456"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                Document d'identité (L'eVisa Maroc EVM)
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="w-full p-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer"
                />
                {uploadedFile && (
                  <p className="mt-2 text-sm text-green-600">
                    ✓ Fichier sélectionné: {uploadedFile.name}
                  </p>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">Formats acceptés: PDF, JPG, PNG (Max 10MB)</p>
            </div>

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
                J'accepte les <span className="text-red-600 font-semibold">Conditions d'utilisation</span> et la{' '}
                <span className="text-red-600 font-semibold">Politique de confidentialité</span>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white py-5 rounded-md font-bold text-lg uppercase tracking-widest shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                  Inscription en cours...
                </>
              ) : (
                <>
                  Créer un compte
                  <span className="text-xl">→</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-600">
              Déjà membre de l'Horizon ?{' '}
              <Link to="/login" className="text-red-600 font-bold hover:underline">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;