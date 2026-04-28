import { useTranslation } from 'react-i18next'; 
 
export const useTranslate = () =
  const { t, i18n } = useTranslation('common'); 
 
  const changeLanguage = (lang) =
    i18n.changeLanguage(lang); 
    sessionStorage.setItem('i18nextLng', lang); 
  }; 
 
  const currentLanguage = i18n.language; 
 
  return { t, changeLanguage, currentLanguage }; 
}; 
