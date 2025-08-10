import React from 'react';
import { motion } from 'framer-motion';
import { StatData } from '../../types';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';
import Card from '../ui/Card';

interface StatCardProps {
  data: StatData;
}

const StatCard: React.FC<StatCardProps> = ({ data }) => {
  const { title, value, change, timeframe } = data;
  const isPositive = change >= 0;
  
  return (
    <Card className="p-5">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <div className="mt-2 flex items-baseline">
        <div className="text-2xl font-semibold">
          {typeof value === 'number' && (title.toLowerCase().includes('durée') ? `${value} min` : value)}
          {typeof value === 'number' && (title.toLowerCase().includes('taux') || title.toLowerCase().includes('qualité') ? '%' : '')}
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <motion.span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
            isPositive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15, delay: 0.2 }}
        >
          {isPositive ? <FiArrowUp className="mr-1" /> : <FiArrowDown className="mr-1" />}
          {Math.abs(change)}%
        </motion.span>
        <span className="ml-2 text-gray-500">{timeframe}</span>
      </div>
    </Card>
  );
};

export default StatCard;
