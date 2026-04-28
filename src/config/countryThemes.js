import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

// Country themes configuration
export const countryThemes = {
  // Morocco
  MA: {
    name: 'Morocco',
    flag: '🇲🇦',
    colors: {
      primary: '#9E0418',
      secondary: '#C1272D',
      accent: '#F1BF00',
      background: '#FFF8F3',
      text: '#221A0F',
      textVariant: '#5A403E',
      overlay: 'from-primary/80 via-primary/40 to-transparent'
    },
    monuments: [
      {
        name: 'Hassan II Mosque',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCA0blaoi9_QJEpwpUjVB7CSMoDe7i8DA4Zj63WUNHvJUWLIVjx-T7T-f5_0Xe-MjNCTKzPoQpsZyzUbJGfTNQMaqXX_SrjNo0yIQtm4R9snIfwZGW4clGcTnP-EDK8rPkW7oSDRHLAj6ODqtzEhRg3MM96XcD7Ww64CRqS4l7jpbyMdlDH2lVB2sUGz8T6D9ETV-2kI_iv1y7T6206O_QL2LHuY_imdIVN7q7JsH0kGoiAyDNlQZ_8FCoTH2W-btktcKO-Tb0DizY',
        description: 'Casablanca - Chef-d\'œuvre architectural'
      },
      {
        name: 'Jemaa el-Fnaa',
        image: 'https://images.unsplash.com/photo-1597212612840-4d0b8c8d2b5a?w=1200',
        description: 'Marrakech - Place mythique'
      },
      {
        name: 'Chefchaouen',
        image: 'https://images.unsplash.com/photo-1548555296-9c2dab8f0f8c?w=1200',
        description: 'La ville bleue'
      }
    ],
    welcomeMessage: 'Welcome to Morocco! 🇲🇦 Marhaba!',
    localTips: ['Drink mint tea', 'Visit the souks', 'Enjoy tagine']
  },
  // Spain
  ES: {
    name: 'Spain',
    flag: '🇪🇸',
    colors: {
      primary: '#AA151B',
      secondary: '#F1BF00',
      accent: '#E8E8E8',
      background: '#FFFBF0',
      text: '#221A0F',
      textVariant: '#5A403E',
      overlay: 'from-black/40 via-transparent to-transparent'
    },
    monuments: [
      {
        name: 'Sagrada Familia',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt4IFf4ZtYDK8_eBjwymdzp0ILoNyFGogm0hTpbfX6edE_Xc66znCaGJAdwWGFCecO3ms1tp3eBhX_HSo3IQ_U0r75TV-Yf4OoDNg_hZq6wpO5YGxCZQW6NZxqXvNQRA7tuEd7_PexCs7jhBp9dSGr3XiEP-DGRtf8sq2SkKnVNNRvQoO3z28Zqla5A_G38Fx3z-umYRKaZQyhMeuGESi7EGTqgEgcjBjIyRfy43Kcn_uuWKyLFZOWpTxe7HzIMztlCtokUuYQrgrd',
        description: 'Barcelona - Gaudí masterpiece'
      },
      {
        name: 'Alhambra de Granada',
        image: 'https://images.unsplash.com/photo-1593784991268-d1b3f6dd7d2e?w=1200',
        description: 'Granada - Nasrid palace'
      },
      {
        name: 'Plaza Mayor Madrid',
        image: 'https://images.unsplash.com/photo-1555975496-10aed3c0ceab?w=1200',
        description: 'Madrid - Heart of the capital'
      }
    ],
    welcomeMessage: '¡Bienvenido a España! ¡Vamos! 🇪🇸',
    localTips: ['Try paella', 'Enjoy siesta', 'Dance flamenco']
  },
  // Portugal
  PT: {
    name: 'Portugal',
    flag: '🇵🇹',
    colors: {
      primary: '#006600',
      secondary: '#CC0000',
      accent: '#FFD700',
      background: '#FFF9F0',
      text: '#221A0F',
      textVariant: '#5A403E',
      overlay: 'from-inverse-surface/80 via-transparent to-transparent'
    },
    monuments: [
      {
        name: 'Torre de Belém',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxmpiGs38If9yc3xmZTfuw9r7OIj07pRZn99Ll7Zgt9NeuZ8RZA3oWlwMQFQZSp0yy7PNGoO_09PGxLPp92L7MK_4oTHmIl40wMcb1vBd1jZ7jM-igpz4q_vZcguYSgahiK6ejcZQvLaMiU33fRSxhG_GmTOdNTMoECFtoGYIoBDYVJk911zyqlTAUHFb-m2uTzIKlC6yyCAbhVMAQWq3I3RJkOQv9kfsiss28aZ_pFIuhthyTBiX9QxoNLO1XZcFcd3KgR0c9M0M',
        description: 'Lisbon - Iconic tower'
      },
      {
        name: 'Palácio da Pena',
        image: 'https://images.unsplash.com/photo-1585202900225-6d3ac20a6962?w=1200',
        description: 'Sintra - Romantic palace'
      }
    ],
    welcomeMessage: 'Bem-vindo a Portugal! 🇵🇹',
    localTips: ['Eat pastéis de nata', 'Taste port wine', 'Listen to fado']
  },
  // Argentina
  AR: {
    name: 'Argentina',
    flag: '🇦🇷',
    colors: {
      primary: '#74ACDF',
      secondary: '#FFFFFF',
      accent: '#F0A500',
      background: '#F5F5F0',
      text: '#221A0F',
      textVariant: '#5A403E',
      overlay: 'from-secondary/30 via-transparent to-transparent'
    },
    monuments: [
      {
        name: 'Obelisco de Buenos Aires',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3skP4NXRmTsHpEo6ic9tgPnIr24AqK1xzqKZKBaU_VKwrKrumMbEv_RkvTQIeQPx4Fj7dFTjWPiOUQeB5bDfURqvNpf8pKKE0i4yRYyr6sAx_S2e5JGugLsbma4UpPRbe9XphY3_KjGHWdgBwuuTFMj3LnmGjd0tKTFbhn0yawdb7_74T5VSBIsrC-HPLThmGdgrLdqImGxUoGTRBNzpF2c_O-XhDBHwyOlayjMNV20c728Rtq2VZQ9rrDpSMEI3wUU3ApT8DGzU',
        description: 'Buenos Aires - Iconic monument'
      },
      {
        name: 'Glaciar Perito Moreno',
        image: 'https://images.unsplash.com/photo-1569174173145-3be2f439c46e?w=1200',
        description: 'Patagonia - Natural wonder'
      },
      {
        name: 'Casa Rosada',
        image: 'https://images.unsplash.com/photo-1597493983640-cb404ad53de3?w=1200',
        description: 'Buenos Aires - Presidential palace'
      }
    ],
    welcomeMessage: '¡Bienvenido a Argentina! Vamos Messi! 🇦🇷',
    localTips: ['Eat asado', 'Drink mate', 'Dance tango']
  },
  // Uruguay
  UY: {
    name: 'Uruguay',
    flag: '🇺🇾',
    colors: {
      primary: '#0038A8',
      secondary: '#FFFFFF',
      accent: '#FCD116',
      background: '#F5F5F0',
      text: '#221A0F',
      textVariant: '#5A403E',
      overlay: 'from-surface/80 via-surface/40 to-secondary/30'
    },
    monuments: [
      {
        name: 'Montevideo Skyline',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO5wnkNy945HImIkPM1d4c3c8Q5c9VPbwaZxu_wnDQ039N6yXYTscq9X3P-yHUeg88Uomv98a2yLV5ycfqNECDUXQN2OBjr9ubvsL3eqwA8dAdAKYJeKWrTdtsReLMRKkjEdk2Vw5v_b88HwOjGFvFZdhy7SyOhiLIi9CuLyjZkVUwoQQpnXDLohnUtVgL4S14pIUw1eWh3CBDFxQ9nSo35FEO5kHYK-pDvPRX3TjlnCKOea2jjqOlaOFPJ-hwNdzRCdBiH5k3COQ',
        description: 'Montevideo - Capital city'
      },
      {
        name: 'Estadio Centenario',
        image: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200',
        description: 'Montevideo - Football temple'
      },
      {
        name: 'Punta del Este',
        image: 'https://images.unsplash.com/photo-1519972064555-542444e71b54?w=1200',
        description: 'Famous beach resort'
      }
    ],
    welcomeMessage: '¡Bienvenido a Uruguay! ¡La Celeste! 🇺🇾',
    localTips: ['Try Uruguayan asado', 'Drink mate', 'Walk along the Rambla']
  },
};

export const defaultTheme = {
  name: 'World',
  flag: '🌍',
  colors: {
    primary: '#9E0418',
    secondary: '#C1272D',
    accent: '#F1BF00',
    background: '#FFF8F3',
    text: '#221A0F',
    textVariant: '#5A403E',
    overlay: 'from-primary/80 via-primary/40 to-transparent'
  },
  monuments: [
    {
      name: 'FIFA World Cup 2030',
      image: 'https://images.unsplash.com/photo-1529257414772-1960b7be9ebf?w=1200',
      description: 'Morocco - Portugal - Spain'
    }
  ],
  welcomeMessage: 'Welcome to The Atlas Horizon! 🌍',
  localTips: ['Enjoy the matches', 'Discover new cultures', 'Make memories']
};
