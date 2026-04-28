// src/data/mockData.js

export const cities = [
  {
    id: 1,
    name: "Casablanca",
    title: "Grand Finale",
    description: "The vibrant economic heart and home to the 115,000 capacity Grand Stade.",
    image: "/images/cities/casablanca.jpg"
  },
  {
    id: 2,
    name: "Marrakech",
    title: "Cultural Oasis",
    description: "Where the Red City's souks meet the adrenaline of the fan festival.",
    image: "/images/cities/marrakech.jpg"
  },
  {
    id: 3,
    name: "Tangier",
    title: "Gateway to Europe",
    description: "Breezy Mediterranean vibes at the northern tip where continents collide.",
    image: "/images/cities/tangier.jpg"
  },
  {
    id: 4,
    name: "Rabat",
    title: "The Royal Capital",
    description: "Elegant garden city hosting key group stage matches and diplomacy.",
    image: "/images/cities/rabat.jpg"
  },
  {
    id: 5,
    name: "Agadir",
    title: "Atlantic Sun",
    description: "Endless coastlines for fans looking for sun between high-stakes matches.",
    image: "/images/cities/agadir.jpg"
  },
  {
    id: 6,
    name: "Fes",
    title: "Spiritual Home",
    description: "Experience the world's oldest pedestrian medina through football.",
    image: "/images/cities/fes.jpg"
  }
]

export const matches = [
  {
    id: 1,
    team1: "Morocco",
    team2: "Portugal",
    group: "Group A • Match 01",
    date: "June 08",
    time: "20:00 GMT",
    stadium: "Grand Stade de Casablanca",
    city: "Casablanca",
    price: 145,
    availability: "Limited availability",
    status: "Confirmed",
    image: "/images/matches/morocco-portugal.jpg",
    team1Flag: "/images/flags/morocco.png",
    team2Flag: "/images/flags/portugal.png"
  },
  {
    id: 2,
    team1: "Spain",
    team2: "Egypt",
    group: "Group B • Match 14",
    date: "June 12",
    time: "18:00 GMT",
    stadium: "Stade Ibn Batouta",
    city: "Tangier",
    price: 85,
    availability: "Good availability",
    status: "Confirmed",
    image: "/images/matches/spain-egypt.jpg",
    team1Flag: "/images/flags/spain.png",
    team2Flag: "/images/flags/egypt.png"
  },
  {
    id: 3,
    team1: "Argentina",
    team2: "Japan",
    group: "Group D • Match 21",
    date: "June 15",
    time: "21:00 GMT",
    stadium: "Stade de Marrakech",
    city: "Marrakech",
    price: 95,
    availability: "Good availability",
    status: "Confirmed",
    image: "/images/matches/argentina-japan.jpg",
    team1Flag: "/images/flags/argentina.png",
    team2Flag: "/images/flags/japan.png"
  },
  {
    id: 4,
    team1: "Brazil",
    team2: "France",
    group: "Group F • Match 32",
    date: "June 18",
    time: "21:00 GMT",
    stadium: "Stade Moulay Abdellah",
    city: "Rabat",
    price: 110,
    availability: "Selling Fast",
    status: "Review",
    image: "/images/matches/brazil-france.jpg",
    team1Flag: "/images/flags/brazil.png",
    team2Flag: "/images/flags/france.png"
  },
  {
    id: 5,
    team1: "Morocco",
    team2: "Canada",
    group: "Group A • Match 45",
    date: "June 22",
    time: "18:00 GMT",
    stadium: "Grand Stade d'Agadir",
    city: "Agadir",
    price: 75,
    availability: "Standard availability",
    status: "Confirmed",
    image: "/images/matches/morocco-canada.jpg",
    team1Flag: "/images/flags/morocco.png",
    team2Flag: "/images/flags/canada.png"
  },
  {
    id: 6,
    team1: "England",
    team2: "Germany",
    group: "Group C • Match 18",
    date: "June 14",
    time: "16:00 GMT",
    stadium: "Stade de Tanger",
    city: "Tangier",
    price: 130,
    availability: "Limited availability",
    status: "Confirmed",
    image: "/images/matches/england-germany.jpg",
    team1Flag: "/images/flags/england.png",
    team2Flag: "/images/flags/germany.png"
  },
  {
    id: 7,
    team1: "Italy",
    team2: "Netherlands",
    group: "Group E • Match 27",
    date: "June 16",
    time: "19:00 GMT",
    stadium: "Stade de Marrakech",
    city: "Marrakech",
    price: 100,
    availability: "Good availability",
    status: "Confirmed",
    image: "/images/matches/italy-netherlands.jpg",
    team1Flag: "/images/flags/italy.png",
    team2Flag: "/images/flags/netherlands.png"
  },
  {
    id: 8,
    team1: "Portugal",
    team2: "Brazil",
    group: "Round of 16 • Match 49",
    date: "June 25",
    time: "21:00 GMT",
    stadium: "Grand Stade de Casablanca",
    city: "Casablanca",
    price: 180,
    availability: "Selling Fast",
    status: "Review",
    image: "/images/matches/portugal-brazil.jpg",
    team1Flag: "/images/flags/portugal.png",
    team2Flag: "/images/flags/brazil.png"
  }
]

export const tripData = {
  id: "TRIP-2024-001",
  dates: {
    start: "June 08, 2030",
    end: "June 22, 2030"
  },
  travelers: 4,
  totalDays: 14,
  totalDistance: "1,420 km",
  travelTime: "18h 45m",
  itinerary: [
    {
      day: 1,
      date: "June 08",
      title: "Casablanca Arrival",
      type: "Arrival",
      image: "/images/trip/casablanca-arrival.jpg",
      activities: [
        { type: "hotel", name: "Four Seasons Casablanca", icon: "hotel" },
        { type: "restaurant", name: "Rick's Café", icon: "restaurant" }
      ]
    },
    {
      day: 2,
      date: "June 09",
      title: "The Royal Match in Rabat",
      type: "Match Day",
      image: "/images/trip/rabat-match.jpg",
      match: {
        team1: "Morocco",
        team2: "Spain",
        stadium: "Prince Moulay Abdellah Stadium",
        time: "20:00",
        gate: "C4",
        row: "12",
        image: "/images/matches/morocco-spain.jpg"
      }
    },
    {
      day: 3,
      date: "June 10",
      title: "Marrakesh Immersion",
      type: "Culture",
      image: "/images/trip/marrakech-culture.jpg",
      description: "Spend the morning in the Jardin Majorelle before heading to Jemaa el-Fnaa for an artisanal dinner experience.",
      activities: ["Souk Tour", "Hammam Visit"]
    },
    {
      day: 4,
      date: "June 11",
      title: "Atlas Mountains Excursion",
      type: "Adventure",
      image: "/images/trip/atlas-mountains.jpg",
      description: "A day trip to the breathtaking Atlas Mountains. Visit traditional Berber villages and enjoy panoramic views.",
      activities: ["Mountain Trek", "Berber Lunch", "Waterfall Visit"]
    },
    {
      day: 5,
      date: "June 12",
      title: "Tangier Explorer",
      type: "Culture",
      image: "/images/trip/tangier.jpg",
      description: "Discover the gateway between Africa and Europe. Explore the Mediterranean coast and the historic medina.",
      activities: ["Caves of Hercules", "Cap Spartel", "Medina Tour"]
    },
    {
      day: 6,
      date: "June 13",
      title: "Match Day in Tangier",
      type: "Match Day",
      image: "/images/trip/tangier-match.jpg",
      match: {
        team1: "Spain",
        team2: "Egypt",
        stadium: "Stade Ibn Batouta",
        time: "18:00",
        gate: "B2",
        row: "8",
        image: "/images/matches/spain-egypt.jpg"
      }
    }
  ],
  recommendations: [
    {
      id: 1,
      title: "Al-Boraq High Speed",
      description: "Consider the high-speed rail between Casablanca and Tangier. It saves 3 hours of driving and offers premium panoramic views.",
      icon: "train",
      action: "Change Transport"
    },
    {
      id: 2,
      title: "The Artisan Market Card",
      description: "Your World Cup pass grants 15% discount at certified cooperatives in the Marrakesh Medina.",
      icon: "payments",
      action: "Learn More"
    },
    {
      id: 3,
      title: "Local Cuisine Experience",
      description: "Book a traditional cooking class in Fes to learn the secrets of Moroccan gastronomy.",
      icon: "restaurant",
      action: "Book Now"
    }
  ]
}

export const stadiums = [
  {
    id: 1,
    name: "Grand Stade de Casablanca",
    city: "Casablanca",
    capacity: 115000,
    image: "/images/stadiums/casablanca-stadium.jpg",
    matches: 12
  },
  {
    id: 2,
    name: "Stade de Marrakech",
    city: "Marrakech",
    capacity: 45000,
    image: "/images/stadiums/marrakech-stadium.jpg",
    matches: 8
  },
  {
    id: 3,
    name: "Stade Ibn Batouta",
    city: "Tangier",
    capacity: 65000,
    image: "/images/stadiums/tangier-stadium.jpg",
    matches: 10
  },
  {
    id: 4,
    name: "Stade Moulay Abdellah",
    city: "Rabat",
    capacity: 53000,
    image: "/images/stadiums/rabat-stadium.jpg",
    matches: 8
  },
  {
    id: 5,
    name: "Grand Stade d'Agadir",
    city: "Agadir",
    capacity: 45000,
    image: "/images/stadiums/agadir-stadium.jpg",
    matches: 6
  },
  {
    id: 6,
    name: "Stade de Fes",
    city: "Fes",
    capacity: 45000,
    image: "/images/stadiums/fes-stadium.jpg",
    matches: 6
  }
]

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    country: "United States",
    avatar: "/images/avatars/sarah.jpg",
    text: "The Atlas Horizon made planning our World Cup trip incredibly easy. The itinerary suggestions were spot on!",
    rating: 5
  },
  {
    id: 2,
    name: "Mohamed Al-Rashid",
    country: "UAE",
    avatar: "/images/avatars/mohamed.jpg",
    text: "An unforgettable experience! The hospitality and organization were world-class.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma Watson",
    country: "United Kingdom",
    avatar: "/images/avatars/emma.jpg",
    text: "Best World Cup experience ever! The Moroccan culture and football atmosphere are incredible.",
    rating: 5
  }
]

export const faqs = [
  {
    id: 1,
    question: "When do tickets go on sale?",
    answer: "Tickets will be available starting December 1st, 2028. Sign up for early access notifications."
  },
  {
    id: 2,
    question: "How do I get a fan visa?",
    answer: "Morocco offers a special 'Fan Visa' for ticket holders. Apply online through the official portal."
  },
  {
    id: 3,
    question: "What are the transportation options?",
    answer: "High-speed trains, domestic flights, and dedicated fan shuttles connect all host cities."
  },
  {
    id: 4,
    question: "Can I buy a package deal?",
    answer: "Yes! We offer complete packages including tickets, accommodation, and transportation."
  }
]