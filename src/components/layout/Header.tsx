import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiSettings, FiUser, FiHelpCircle, FiBell } from 'react-icons/fi';
import { currentUser } from '../../data/mockData';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const statusColors = {
    available: 'bg-green-500',
    busy: 'bg-red-500',
    away: 'bg-yellow-500',
    offline: 'bg-gray-400'
  };

  return (
    <motion.header 
      className={`fixed w-full top-0 z-30 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.03 }}
          >
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full p-2 mr-3">
              <FiPhone className="text-white text-xl" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
              VoipConnect
            </h1>
          </motion.div>

          {/* Nav Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiHelpCircle size={20} />
            </motion.button>
            <motion.button 
              className="text-gray-600 hover:text-blue-600 transition-colors relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiBell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                2
              </span>
            </motion.button>
            <motion.button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiSettings size={20} />
            </motion.button>

            {/* User Profile */}
            <motion.div 
              className="flex items-center space-x-3 ml-4"
              whileHover={{ scale: 1.03 }}
            >
              <div className="relative">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                />
                <div className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${statusColors[currentUser.status]}`} />
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-medium">{currentUser.name}</p>
                <p className="text-xs text-gray-500">Ext. {currentUser.extension}</p>
              </div>
            </motion.div>
          </div>

          {/* Mobile Menu Icon */}
          <motion.button 
            className="md:hidden text-gray-600"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiUser size={24} />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
