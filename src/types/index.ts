export interface Call {
  id: string;
  number: string;
  name: string;
  type: 'incoming' | 'outgoing' | 'missed';
  duration: string;
  timestamp: Date;
  status: 'active' | 'ended' | 'ongoing';
}

export interface Contact {
  id: string;
  name: string;
  number: string;
  company?: string;
  favorite: boolean;
}

export interface User {
  id: string;
  name: string;
  extension: string;
  avatar: string;
  status: 'available' | 'busy' | 'away' | 'offline';
}

export interface StatData {
  title: string;
  value: number;
  change: number;
  timeframe: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string | string[];
    borderColor?: string;
    borderWidth?: number;
  }[];
}
