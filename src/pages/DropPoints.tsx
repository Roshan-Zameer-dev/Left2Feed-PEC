import React, { useState } from 'react';
import { MapPin, Clock, Phone, Star, Navigation } from 'lucide-react';
import Button from '../components/Button';

interface DropPoint {
  id: string;
  name: string;
  type: 'ngo' | 'shelter' | 'orphanage' | 'old-age-home' | 'community-kitchen';
  location: string;
  distance: string;
  rating: number;
  capacity: string;
  openHours: string;
  contact: string;
  verified: boolean;
  lastActive: string;
  specialties: string[];
}

const DropPoints: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'capacity'>('distance');

  const dropPoints: DropPoint[] = [
    {
      id: '1',
      name: 'Brindavanam Old Age Home',
      type: 'old-age-home',
      location: 'Ganga Avenue, Alapakkam, Chennai - 600116',
      distance: '2.5 km',
      rating: 4.8,
      capacity: '50 residents',
      openHours: '9 AM - 6 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '1 hour ago',
      specialties: ['Senior Care', 'Medical Support'],
    },
    {
      id: '2',
      name: 'Udhavum Ullangal',
      type: 'old-age-home',
      location: 'No 9, West Karikalan 2nd Street, Adambakkam, Chennai - 600088',
      distance: '3.2 km',
      rating: 4.7,
      capacity: '40 residents',
      openHours: '10 AM - 5 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '2 hours ago',
      specialties: ['Rehabilitation', 'Elderly Care'],
    },
    {
      id: '3',
      name: 'Sri Poorna Mahameru Trust',
      type: 'old-age-home',
      location: 'Sankara Salai, Old Pallavaram, Chennai - 600117',
      distance: '4.1 km',
      rating: 4.9,
      capacity: '60 residents',
      openHours: '24/7',
      contact: '044-22472483 / 9444865170',
      verified: true,
      lastActive: '30 minutes ago',
      specialties: ['Dementia Care', 'Nursing'],
    },
    {
      id: '4',
      name: 'Anbaham (CSI Home for Aged)',
      type: 'old-age-home',
      location: '7, VOC Nagar, Velachery, Chennai - 600042',
      distance: '1.8 km',
      rating: 4.6,
      capacity: '45 residents',
      openHours: '9 AM - 7 PM',
      contact: '+91 (44) 26538026',
      verified: true,
      lastActive: '4 hours ago',
      specialties: ['Spiritual Support', 'Community Living'],
    },
    {
      id: '5',
      name: 'Agape Elders Home',
      type: 'old-age-home',
      location: '10, 3rd Road Cross Street, R.K. Nagar, R.A. Puram, Chennai - 600028',
      distance: '5.5 km',
      rating: 4.8,
      capacity: '30 residents',
      openHours: '8 AM - 8 PM',
      contact: '044-24956876 / 044-24611023',
      verified: true,
      lastActive: '5 hours ago',
      specialties: ['Assisted Living', 'Healthcare'],
    },
    {
      id: '6',
      name: 'Charus Home for Aged',
      type: 'old-age-home',
      location: '10, Abdul Azeez Street, T. Nagar, Chennai - 600017',
      distance: '2.0 km',
      rating: 4.5,
      capacity: '25 residents',
      openHours: '9 AM - 6 PM',
      contact: '044-24352669 / 9444949321',
      verified: true,
      lastActive: '1 day ago',
      specialties: ['Comfort Care', 'Recreational Activities'],
    },
    {
      id: '7',
      name: 'Sami Old Age Home',
      type: 'old-age-home',
      location: '1st Street, VGP Srinivasa Nagar, Madambakkam Road, Rajakilpakkam, Chennai - 600073',
      distance: '6.2 km',
      rating: 4.7,
      capacity: '55 residents',
      openHours: '10 AM - 6 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '2 days ago',
      specialties: ['Physiotherapy', 'Counseling'],
    },
    {
      id: '8',
      name: 'Pachaiammal Trust Anbagam',
      type: 'old-age-home',
      location: 'VOC Street, Kaikankuppam Road, Valasaravakkam, Chennai - 600087',
      distance: '3.8 km',
      rating: 4.6,
      capacity: '35 residents',
      openHours: '9 AM - 5 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '3 hours ago',
      specialties: ['Nutritious Meals', 'Health Checkups'],
    },
    {
      id: '9',
      name: 'Sakthi Adaravu Illam',
      type: 'old-age-home',
      location: '1st Main Road, Maduravoyal, Chennai - 600095',
      distance: '4.5 km',
      rating: 4.8,
      capacity: '40 residents',
      openHours: '8 AM - 7 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '6 hours ago',
      specialties: ['Bedridden Care', 'Palliative Care'],
    },
    {
      id: '10',
      name: 'Vetri Old Age Home',
      type: 'old-age-home',
      location: 'Chennai',
      distance: '7.0 km',
      rating: 4.5,
      capacity: '30 residents',
      openHours: '9 AM - 6 PM',
      contact: '9841012345',
      verified: true,
      lastActive: '12 hours ago',
      specialties: ['Short Term Stay', 'Long Term Stay'],
    },
    {
      id: '11',
      name: 'Good Life Centre',
      type: 'orphanage',
      location: '12, Loganathan Street, Tambaram West, Chennai - 600045',
      distance: '3.5 km',
      rating: 4.8,
      capacity: '40 children',
      openHours: '9 AM - 6 PM',
      contact: '044-22264140',
      verified: true,
      lastActive: '1 hour ago',
      specialties: ['Child Care', 'Education'],
    },
    {
      id: '12',
      name: 'Christ Faith Home for Children',
      type: 'orphanage',
      location: 'Mettu Colony, Manapakkam, Chennai - 600125',
      distance: '5.2 km',
      rating: 4.7,
      capacity: '60 children',
      openHours: '8 AM - 7 PM',
      contact: '044-22520598',
      verified: true,
      lastActive: '2 hours ago',
      specialties: ['Adoption Support', 'Schooling'],
    },
    {
      id: '13',
      name: 'Balagurukulam Orphanage',
      type: 'orphanage',
      location: '1, Ashram Street, Murugambedu, Kallikuppam, Ambattur, Chennai - 600053',
      distance: '6.0 km',
      rating: 4.9,
      capacity: '50 children',
      openHours: '9 AM - 6 PM',
      contact: '044-26581551',
      verified: true,
      lastActive: '45 mins ago',
      specialties: ['Skill Development', 'Cultural Activities'],
    },
    {
      id: '14',
      name: 'All The Children Trust',
      type: 'orphanage',
      location: '39/40, 2nd Palla Street, Kennedy Nagar, Vyasarpadi, Chennai',
      distance: '4.8 km',
      rating: 4.6,
      capacity: '35 children',
      openHours: '10 AM - 5 PM',
      contact: '8939681999',
      verified: true,
      lastActive: '3 hours ago',
      specialties: ['Nutritious Meals', 'Recreation'],
    },
    {
      id: '15',
      name: 'Avvai Home & Orphanage',
      type: 'orphanage',
      location: '24, Besant Avenue Road, Adyar, Chennai - 600020',
      distance: '2.2 km',
      rating: 4.9,
      capacity: '100 children',
      openHours: '9 AM - 8 PM',
      contact: '044-24911248',
      verified: true,
      lastActive: '1 day ago',
      specialties: ['Girls Education', 'Vocational Training'],
    },
    {
      id: '16',
      name: 'Hope Public Charitable Trust',
      type: 'orphanage',
      location: 'Zone-8, Ward-106, 1st Main Road, Muthu Irulandi Colony, Aminjikarai, Chennai - 600030',
      distance: '3.0 km',
      rating: 4.7,
      capacity: '45 children',
      openHours: '9 AM - 6 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '5 hours ago',
      specialties: ['Health Care', 'Counseling'],
    },
    {
      id: '17',
      name: 'Seva Chakkara Orphanage',
      type: 'orphanage',
      location: '89/41, Swami Pillai Street, Choolai, Chennai - 600112',
      distance: '4.5 km',
      rating: 4.5,
      capacity: '30 children',
      openHours: '10 AM - 6 PM',
      contact: '044-25383195',
      verified: true,
      lastActive: '2 days ago',
      specialties: ['Basic Education', 'Sports'],
    },
    {
      id: '18',
      name: 'Ark India Service Society',
      type: 'orphanage',
      location: '7th Cross Street, Thoraipakkam, Sholinganallur, Chennai - 600097',
      distance: '8.5 km',
      rating: 4.8,
      capacity: '70 children',
      openHours: '9 AM - 6 PM',
      contact: '095662 18112',
      verified: true,
      lastActive: '4 hours ago',
      specialties: ['Shelter', 'Computer Training'],
    },
    {
      id: '19',
      name: 'Sivananda Saraswathi Sevashram',
      type: 'orphanage',
      location: '20, Kambar Street, Tambaram East, Chennai - 600059',
      distance: '7.2 km',
      rating: 4.9,
      capacity: '80 children',
      openHours: '8 AM - 8 PM',
      contact: '044-22391078',
      verified: true,
      lastActive: '1 hour ago',
      specialties: ['Holistic Development', 'Yoga'],
    },
    {
      id: '20',
      name: 'Dazzling Stone Orphanage',
      type: 'orphanage',
      location: 'Sirukalathur Main Road, Kundrathur, Chennai - 600069',
      distance: '6.8 km',
      rating: 4.6,
      capacity: '50 children',
      openHours: '9 AM - 5 PM',
      contact: 'Enquiry via portal',
      verified: true,
      lastActive: '6 hours ago',
      specialties: ['Food Support', 'Medical Camps'],
    },
    {
      id: '21',
      name: 'Rehoboth Educational Trust (Men\'s Shelter)',
      type: 'shelter',
      location: 'No. 7, Thiru Nagar Extn, Thiruvottiyur',
      distance: '8.1 km',
      rating: 4.7,
      capacity: '40 beds',
      openHours: '24/7',
      contact: '81246-31003 / 73584-57989',
      verified: true,
      lastActive: '1 hour ago',
      specialties: ['Educational Support', 'Skill Training'],
    },
    {
      id: '22',
      name: 'Rehoboth Educational Trust (Women\'s Shelter)',
      type: 'shelter',
      location: 'No. 601, Gandhi Nagar, Wimco Nagar',
      distance: '8.5 km',
      rating: 4.8,
      capacity: '35 beds',
      openHours: '24/7',
      contact: '86750-61943 / 73584-57989',
      verified: true,
      lastActive: '2 hours ago',
      specialties: ['Women Empowerment', 'Counseling'],
    },
    {
      id: '23',
      name: 'Don Bosco Anbu Illam (Girls\' Shelter)',
      type: 'shelter',
      location: 'No. 64, Pope John\'s Garden, Madhavaram',
      distance: '6.5 km',
      rating: 4.9,
      capacity: '50 beds',
      openHours: '6 AM - 9 PM',
      contact: '89256-68215 / 97103-94002',
      verified: true,
      lastActive: '3 hours ago',
      specialties: ['Child Rights', 'Education'],
    },
    {
      id: '24',
      name: 'Don Bosco Anbu Illam (Boys\' Shelter)',
      type: 'shelter',
      location: 'No. 6, Sarvapalli St, Mallishwari Nagar',
      distance: '6.2 km',
      rating: 4.8,
      capacity: '60 beds',
      openHours: '6 AM - 9 PM',
      contact: '90032-01774 / 94440-31098',
      verified: true,
      lastActive: '30 mins ago',
      specialties: ['Rehabilitation', 'Sports'],
    },
    {
      id: '25',
      name: 'CHARDEP (Psycho-Social Men)',
      type: 'shelter',
      location: 'C.D. Hospital Compound, 187, TH Road',
      distance: '5.0 km',
      rating: 4.6,
      capacity: '30 beds',
      openHours: '24/7',
      contact: '89460-88839 / 94440-09988',
      verified: true,
      lastActive: '4 hours ago',
      specialties: ['Mental Health', 'Medical Care'],
    },
    {
      id: '26',
      name: 'R-SOYA Trust (Elderly Men)',
      type: 'shelter',
      location: 'Stinger Street, Vepery, Periyamet',
      distance: '4.2 km',
      rating: 4.7,
      capacity: '25 beds',
      openHours: '24/7',
      contact: '86675-39633 / 98411-86432',
      verified: true,
      lastActive: '5 hours ago',
      specialties: ['Elderly Care', 'Health Support'],
    },
    {
      id: '27',
      name: 'Arockyaa Charitable Trust (Special Women)',
      type: 'shelter',
      location: 'Rajiv Gandhi Gen Hospital, Park Town',
      distance: '4.0 km',
      rating: 4.9,
      capacity: '40 beds',
      openHours: '24/7',
      contact: '97511-22882 / 95517-99919',
      verified: true,
      lastActive: '1 day ago',
      specialties: ['Medical Aid', 'Palliative Care'],
    },
    {
      id: '28',
      name: 'Surabi (Special Men)',
      type: 'shelter',
      location: 'Rajiv Gandhi Gen Hospital, Park Town',
      distance: '4.0 km',
      rating: 4.8,
      capacity: '45 beds',
      openHours: '24/7',
      contact: '75581-15939 / 98407-84290',
      verified: true,
      lastActive: '2 days ago',
      specialties: ['Disability Support', 'Therapy'],
    },
    {
      id: '29',
      name: 'All The Children (General Men)',
      type: 'shelter',
      location: 'NSC Bose Road (Near Broadway Bus Stop)',
      distance: '3.8 km',
      rating: 4.7,
      capacity: '50 beds',
      openHours: '24/7',
      contact: '63746-80993 / 94449-18604',
      verified: true,
      lastActive: '3 hours ago',
      specialties: ['Homeless Support', 'Night Shelter'],
    },
    {
      id: '30',
      name: 'No Food Waste',
      type: 'community-kitchen',
      location: 'Medavakkam Main Rd, Madipakkam',
      distance: '5.5 km',
      rating: 4.9,
      capacity: 'Sundries & Daily Meals',
      openHours: '8 AM - 8 PM',
      contact: '+91 99627-90877',
      verified: true,
      lastActive: '1 hour ago',
      specialties: ['Surplus Recovery', 'Food Distribution'],
    },
    {
      id: '31',
      name: 'Eco Kitchen',
      type: 'community-kitchen',
      location: '8/2, Harichandra 3rd Cross, Injambakkam',
      distance: '9.0 km',
      rating: 4.8,
      capacity: '1000+ meals daily',
      openHours: '6 AM - 6 PM',
      contact: 'Website: ecokitchen.org',
      verified: true,
      lastActive: '30 mins ago',
      specialties: ['Migrant Feeding', 'Jobless Support'],
    },
    {
      id: '32',
      name: 'Akshaya Patra',
      type: 'community-kitchen',
      location: 'Perambur Barracks (Central) & Greams Rd',
      distance: '4.5 km',
      rating: 5.0,
      capacity: 'Large Scale Kitchen',
      openHours: '5 AM - 5 PM',
      contact: '044-25380000 (GCC)',
      verified: true,
      lastActive: '15 mins ago',
      specialties: ['School Meals', 'Mass Feeding'],
    },
    {
      id: '33',
      name: 'ISKCON Kitchen',
      type: 'community-kitchen',
      location: '63, 1st Seaward Rd, Valmiki Nagar',
      distance: '7.5 km',
      rating: 4.9,
      capacity: 'Prasadam Distribution',
      openHours: '10 AM - 8 PM',
      contact: 'connect@hkmchennai.org',
      verified: true,
      lastActive: '2 hours ago',
      specialties: ['Prasadam', 'Spiritual Food'],
    },
    {
      id: '34',
      name: 'Help On Hunger',
      type: 'community-kitchen',
      location: '427, 4th Circular Rd, Secretariat Colony',
      distance: '3.0 km',
      rating: 4.7,
      capacity: 'Daily Food Drives',
      openHours: '9 AM - 7 PM',
      contact: '+91 99620-77780',
      verified: true,
      lastActive: '4 hours ago',
      specialties: ['Homeless Feeding', 'Hunger Relief'],
    },
    {
      id: '35',
      name: 'Shasha Foundation',
      type: 'ngo',
      location: 'Maduranayaken St, Chinna Mettukuppam, Chennai - 600095',
      distance: '6.2 km',
      rating: 4.8,
      capacity: 'Community Support',
      openHours: '9 AM - 6 PM',
      contact: '091760 68303',
      verified: true,
      lastActive: '1 day ago',
      specialties: ['Social Welfare', 'Community Support'],
    },
    {
      id: '36',
      name: 'The Banyan',
      type: 'ngo',
      location: '6th Main Road, Mogappair Eri Scheme, Mogappair West, Chennai - 600037',
      distance: '8.5 km',
      rating: 4.9,
      capacity: 'Mental Health Care',
      openHours: '10 AM - 5 PM',
      contact: '044-26530504 / 9840775912',
      verified: true,
      lastActive: '2 days ago',
      specialties: ['Mental Health', 'Rehabilitation'],
    },
    {
      id: '37',
      name: 'Chennai Volunteers',
      type: 'ngo',
      location: '49, Eldams Road, Vannia Teynampet, Chennai - 600018',
      distance: '4.0 km',
      rating: 4.7,
      capacity: 'Volunteer Network',
      openHours: '9 AM - 6 PM',
      contact: '044-6609 7766',
      verified: true,
      lastActive: '5 hours ago',
      specialties: ['Volunteering', 'Social Causes'],
    },
    {
      id: '38',
      name: 'Ekam Foundation',
      type: 'ngo',
      location: '1A / New No.3, Jayalakshmipuram 2nd Street, Nungambakkam, Chennai - 600034',
      distance: '3.2 km',
      rating: 4.8,
      capacity: 'Child Healthcare',
      openHours: '9:30 AM - 5:30 PM',
      contact: '044-35011773',
      verified: true,
      lastActive: '1 day ago',
      specialties: ['Child Heath', 'Medical Support'],
    },
    {
      id: '39',
      name: 'Rainbow Foundation India',
      type: 'ngo',
      location: 'No.20/1, Loaders Gate, 3rd Lane, Purasaiwakkam, Chennai - 600084',
      distance: '5.8 km',
      rating: 4.6,
      capacity: 'Child Care',
      openHours: '10 AM - 6 PM',
      contact: '089398 89650',
      verified: true,
      lastActive: '3 days ago',
      specialties: ['Child Rights', 'Education'],
    },
    {
      id: '40',
      name: 'Bhumi',
      type: 'ngo',
      location: '13/1, Cenotaph Road, First Lane, Teynampet, Chennai - 600018',
      distance: '4.2 km',
      rating: 4.9,
      capacity: 'Education Support',
      openHours: '9 AM - 6 PM',
      contact: '044-22391014 / 9840091634',
      verified: true,
      lastActive: '2 hours ago',
      specialties: ['Education', 'Civic Welfare'],
    },
    {
      id: '41',
      name: 'Help A Child of India',
      type: 'ngo',
      location: 'No. 67, AC - Block, Anna Nagar, Chennai - 600040',
      distance: '7.0 km',
      rating: 4.7,
      capacity: 'Child Development',
      openHours: '9 AM - 5:30 PM',
      contact: '044-4264 5218',
      verified: true,
      lastActive: '1 week ago',
      specialties: ['Child Dev', 'Community Dev'],
    },
    {
      id: '42',
      name: 'Integrated Development (INDIA NGO)',
      type: 'ngo',
      location: 'Door No. 24, Building No-B1, 6th Main Road, Mogappair West, Chennai - 600037',
      distance: '8.5 km',
      rating: 4.5,
      capacity: 'Social Development',
      openHours: '10 AM - 5 PM',
      contact: '044-2653 3296',
      verified: true,
      lastActive: '4 days ago',
      specialties: ['Rural Dev', 'Women Empowerment'],
    },
    {
      id: '43',
      name: 'Uthavum Karangal',
      type: 'ngo',
      location: '460, N.S.K. Nagar, Arumbakkam, Chennai - 600106',
      distance: '6.0 km',
      rating: 4.8,
      capacity: 'Destitute Support',
      openHours: '24/7',
      contact: '9841554571 / 044-26216321',
      verified: true,
      lastActive: '1 hour ago',
      specialties: ['Orphan Support', 'Medical Aid'],
    },
    {
      id: '44',
      name: 'Dean Foundation',
      type: 'ngo',
      location: 'Old No. 73 / New No. 59, II Street, Aspiran Garden Colony, Kilpauk, Chennai - 600010',
      distance: '5.1 km',
      rating: 4.9,
      capacity: 'Palliative Care',
      openHours: '9 AM - 5 PM',
      contact: '+91-44-26602112',
      verified: true,
      lastActive: '2 days ago',
      specialties: ['Hospice', 'Palliative Care'],
    },
  ];

  const typeFilters = [
    { key: 'all', label: 'All Types', icon: '🏠' },
    { key: 'ngo', label: 'NGOs', icon: '🤝' },
    { key: 'shelter', label: 'Shelters', icon: '🏠' },
    { key: 'orphanage', label: 'Orphanages', icon: '👶' },
    { key: 'old-age-home', label: 'Old Age Homes', icon: '👴' },
    { key: 'community-kitchen', label: 'Community Kitchens', icon: '🍽️' },
  ];

  const getTypeIcon = (type: string) => {
    const icons = {
      ngo: '🤝',
      shelter: '🏠',
      orphanage: '👶',
      'old-age-home': '👴',
      'community-kitchen': '🍽️',
    };
    return icons[type as keyof typeof icons] || '🏠';
  };

  const getTypeColor = (type: string) => {
    const colors = {
      ngo: 'bg-primary-100 text-primary-800 border-primary-200',
      shelter: 'bg-secondary-100 text-secondary-800 border-secondary-200',
      orphanage: 'bg-accent-100 text-accent-800 border-accent-200',
      'old-age-home': 'bg-success-100 text-success-800 border-success-200',
      'community-kitchen': 'bg-warning-100 text-warning-800 border-warning-200',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const filteredDropPoints = dropPoints.filter(point =>
    selectedType === 'all' || point.type === selectedType
  );

  const sortedDropPoints = [...filteredDropPoints].sort((a, b) => {
    switch (sortBy) {
      case 'distance':
        return parseFloat(a.distance) - parseFloat(b.distance);
      case 'rating':
        return b.rating - a.rating;
      case 'capacity':
        return parseInt(b.capacity) - parseInt(a.capacity);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen pt-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Discover Local Drop Points
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Find verified NGOs, shelters, and community kitchens near you for direct food delivery
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Type Filters */}
            <div className="flex flex-wrap gap-2">
              {typeFilters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setSelectedType(filter.key)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${selectedType === filter.key
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/20'
                    }`}
                >
                  <span>{filter.icon}</span>
                  <span>{filter.label}</span>
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white text-sm"
              >
                <option value="distance">Distance</option>
                <option value="rating">Rating</option>
                <option value="capacity">Capacity</option>
              </select>
            </div>
          </div>
        </div>

        {/* Drop Points Grid */}
        <div className="grid gap-6">
          {sortedDropPoints.map((point) => (
            <div
              key={point.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {point.name}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(point.type)}`}>
                          {getTypeIcon(point.type)} {point.type.replace('-', ' ')}
                        </span>
                        {point.verified && (
                          <span className="bg-success-100 text-success-800 px-2 py-1 rounded-full text-xs font-medium border border-success-200">
                            ✓ Verified
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300 mb-3">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{point.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Navigation className="h-4 w-4" />
                          <span>{point.distance}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-accent-500" />
                          <span>{point.rating}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Capacity</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{point.capacity}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Hours</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {point.openHours}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Active</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{point.lastActive}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Specialties</p>
                        <div className="flex flex-wrap gap-2">
                          {point.specialties.map((specialty, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-md text-xs"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-3 lg:ml-6 lg:min-w-0 lg:w-48">
                  <Button
                    variant="primary"
                    onClick={() => {
                      // Open Google Maps directions
                      const encodedLocation = encodeURIComponent(point.location);
                      window.open(`https://maps.google.com/?q=${encodedLocation}`, '_blank');
                    }}
                    fullWidth
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={() => {
                      // Open phone dialer
                      window.open(`tel:${point.contact}`, '_self');
                    }}
                    fullWidth
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => {
                      // Notify in advance functionality
                      console.log('Notify in advance:', point.id);
                    }}
                    fullWidth
                  >
                    Notify in Advance
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map View Toggle
        <div className="mt-8 text-center">
          <Button
            variant="outline"
            onClick={() => {
              // Toggle map view
              console.log('Toggle map view');
            }}
          >
            <MapPin className="h-4 w-4 mr-2" />
            View on Map
          </Button>
        </div> */}
      </div>
    </div>
  );
};

export default DropPoints;