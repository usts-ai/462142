import { Call, Contact, User, StatData, ChartData } from '../types';

export const currentUser: User = {
  id: '1',
  name: 'Thomas Dupont',
  extension: '101',
  avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600',
  status: 'available'
};

export const recentCalls: Call[] = [
  {
    id: '1',
    number: '+33 6 12 34 56 78',
    name: 'Marie Lefèvre',
    type: 'incoming',
    duration: '3:45',
    timestamp: new Date(2025, 7, 10, 10, 23),
    status: 'ended'
  },
  {
    id: '2',
    number: '+33 6 98 76 54 32',
    name: 'Jean Dubois',
    type: 'outgoing',
    duration: '1:12',
    timestamp: new Date(2025, 7, 10, 9, 15),
    status: 'ended'
  },
  {
    id: '3',
    number: '+33 6 45 67 89 01',
    name: 'Sophie Martin',
    type: 'missed',
    duration: '0:00',
    timestamp: new Date(2025, 7, 9, 15, 30),
    status: 'ended'
  },
  {
    id: '4',
    number: '+33 6 22 33 44 55',
    name: 'Pierre Moreau',
    type: 'outgoing',
    duration: '5:18',
    timestamp: new Date(2025, 7, 9, 14, 05),
    status: 'ended'
  },
  {
    id: '5',
    number: '+33 6 11 22 33 44',
    name: 'Émilie Petit',
    type: 'incoming',
    duration: '2:35',
    timestamp: new Date(2025, 7, 9, 11, 47),
    status: 'ended'
  }
];

export const contacts: Contact[] = [
  {
    id: '1',
    name: 'Marie Lefèvre',
    number: '+33 6 12 34 56 78',
    company: 'TechSolutions SAS',
    favorite: true
  },
  {
    id: '2',
    name: 'Jean Dubois',
    number: '+33 6 98 76 54 32',
    company: 'Innovate SARL',
    favorite: true
  },
  {
    id: '3',
    name: 'Sophie Martin',
    number: '+33 6 45 67 89 01',
    company: 'DataCom France',
    favorite: false
  },
  {
    id: '4',
    name: 'Pierre Moreau',
    number: '+33 6 22 33 44 55',
    company: 'CloudTech SAS',
    favorite: false
  },
  {
    id: '5',
    name: 'Émilie Petit',
    number: '+33 6 11 22 33 44',
    company: 'Réseau Plus',
    favorite: true
  }
];

export const statCards: StatData[] = [
  {
    title: 'Appels aujourd\'hui',
    value: 15,
    change: 8.5,
    timeframe: 'vs hier'
  },
  {
    title: 'Durée moyenne',
    value: 3.2,
    change: -1.5,
    timeframe: 'vs semaine dernière'
  },
  {
    title: 'Taux de réponse',
    value: 92,
    change: 2.4,
    timeframe: 'vs semaine dernière'
  },
  {
    title: 'Qualité audio',
    value: 98,
    change: 0.5,
    timeframe: 'vs mois dernier'
  }
];

export const weeklyCallsData: ChartData = {
  labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
  datasets: [
    {
      label: 'Appels entrants',
      data: [12, 19, 15, 17, 20, 8, 5],
      backgroundColor: 'rgba(29, 78, 216, 0.6)',
      borderColor: 'rgba(29, 78, 216, 1)',
      borderWidth: 1
    },
    {
      label: 'Appels sortants',
      data: [8, 15, 12, 14, 16, 4, 2],
      backgroundColor: 'rgba(14, 165, 233, 0.6)',
      borderColor: 'rgba(14, 165, 233, 1)',
      borderWidth: 1
    }
  ]
};

export const callTypeData: ChartData = {
  labels: ['Entrants', 'Sortants', 'Manqués'],
  datasets: [
    {
      label: 'Répartition des appels',
      data: [45, 35, 20],
      backgroundColor: [
        'rgba(16, 185, 129, 0.7)',
        'rgba(59, 130, 246, 0.7)',
        'rgba(239, 68, 68, 0.7)'
      ]
    }
  ]
};
