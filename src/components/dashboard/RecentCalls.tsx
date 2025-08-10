import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiPhoneIncoming, FiPhoneOutgoing, FiPhoneMissed } from 'react-icons/fi';
import { Call } from '../../types';
import Card from '../ui/Card';

interface RecentCallsProps {
  calls: Call[];
  className?: string;
}

const RecentCalls: React.FC<RecentCallsProps> = ({ calls, className = '' }) => {
  // Format timestamp to a readable time
  const formatTime = (timestamp: Date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(timestamp);
  };

  // Format timestamp to a readable date if not today
  const formatDate = (timestamp: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (timestamp.toDateString() === today.toDateString()) {
      return "Aujourd'hui";
    } else if (timestamp.toDateString() === yesterday.toDateString()) {
      return 'Hier';
    } else {
      return new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: '2-digit'
      }).format(timestamp);
    }
  };

  // Get the appropriate icon for the call type
  const getCallIcon = (type: string) => {
    switch (type) {
      case 'incoming':
        return <FiPhoneIncoming className="text-green-500" size={18} />;
      case 'outgoing':
        return <FiPhoneOutgoing className="text-blue-500" size={18} />;
      case 'missed':
        return <FiPhoneMissed className="text-red-500" size={18} />;
      default:
        return <FiPhone className="text-gray-500" size={18} />;
    }
  };

  // Animation variants for list items
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <Card className={`p-5 ${className}`} hoverEffect={false}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Appels récents</h3>
        <motion.button 
          className="text-sm text-blue-600 hover:text-blue-800"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tout
        </motion.button>
      </div>

      <motion.ul
        className="space-y-3"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {calls.map((call) => (
          <motion.li 
            key={call.id}
            className="flex items-center p-3 hover:bg-gray-50 rounded-md transition-colors cursor-pointer"
            variants={item}
          >
            <div className="bg-gray-100 rounded-full p-2 mr-4">
              {getCallIcon(call.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {call.name}
                </p>
                <p className="text-xs text-gray-500">
                  {formatTime(call.timestamp)}
                </p>
              </div>
              <div className="flex justify-between mt-1">
                <p className="text-xs text-gray-500 truncate">
                  {call.number}
                </p>
                <p className="text-xs text-gray-500">
                  {formatDate(call.timestamp)}
                </p>
              </div>
            </div>
            
            <div className="ml-4 flex items-center">
              <p className="text-xs text-gray-500 mr-2">{call.duration}</p>
              <motion.button
                className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 p-2 rounded-full transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiPhone size={16} />
              </motion.button>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </Card>
  );
};

export default RecentCalls;
