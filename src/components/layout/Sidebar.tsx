import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiUsers, FiClock, FiSettings, FiHelpCircle, FiMenu, FiX } from 'react-icons/fi';

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const [expanded, setExpanded] = useState(true);
  const [activeItem, setActiveItem] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: FiPhone, label: 'Softphone' },
    { id: 'contacts', icon: FiUsers, label: 'Contacts' },
    { id: 'history', icon: FiClock, label: 'Historique' },
    { id: 'settings', icon: FiSettings, label: 'Paramètres' },
    { id: 'help', icon: FiHelpCircle, label: 'Aide' },
  ];

  const toggleSidebar = () => {
    setExpanded(!expanded);
  };

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    if (window.innerWidth < 768) {
      setIsMobileOpen(false);
    }
  };

  const sidebarVariants = {
    expanded: {
      width: '240px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    collapsed: {
      width: '80px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };

  const mobileMenuVariants = {
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    closed: {
      x: '-100%',
      opacity: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };

  const itemVariants = {
    hover: {
      scale: 1.05,
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      color: '#3b82f6'
    },
    active: {
      backgroundColor: 'rgba(59, 130, 246, 0.15)',
      color: '#3b82f6',
      fontWeight: 600
    }
  };

  // Desktop sidebar
  const desktopSidebar = (
    <motion.div
      className={`hidden md:flex flex-col h-screen bg-white border-r border-gray-200 pt-20 ${className}`}
      variants={sidebarVariants}
      initial="expanded"
      animate={expanded ? 'expanded' : 'collapsed'}
    >
      <div className="flex justify-end px-4 mb-6">
        <motion.button
          onClick={toggleSidebar}
          className="text-gray-500 hover:text-blue-600 p-2 rounded-md"
          whileHover={{ rotate: 180, scale: 1.1 }}
          transition={{ duration: 0.3 }}
        >
          {expanded ? <FiX size={18} /> : <FiMenu size={18} />}
        </motion.button>
      </div>

      <div className="flex-1">
        {menuItems.map((item) => (
          <motion.div
            key={item.id}
            className={`flex items-center px-4 py-3 cursor-pointer ${
              activeItem === item.id ? 'text-blue-600' : 'text-gray-600'
            }`}
            onClick={() => handleItemClick(item.id)}
            variants={itemVariants}
            whileHover="hover"
            animate={activeItem === item.id ? 'active' : {}}
          >
            <item.icon size={20} />
            {expanded && (
              <motion.span
                className="ml-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {item.label}
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  // Mobile menu toggle button
  const mobileMenuToggle = (
    <motion.button
      className="md:hidden fixed top-20 left-4 z-40 bg-white p-2 rounded-full shadow-md text-gray-600"
      onClick={toggleMobileMenu}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {isMobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
    </motion.button>
  );

  // Mobile sidebar
  const mobileSidebar = (
    <motion.div
      className="md:hidden fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-xl pt-20"
      variants={mobileMenuVariants}
      initial="closed"
      animate={isMobileOpen ? 'open' : 'closed'}
    >
      <div className="flex-1 mt-4">
        {menuItems.map((item) => (
          <motion.div
            key={item.id}
            className={`flex items-center px-6 py-4 cursor-pointer ${
              activeItem === item.id ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
            }`}
            onClick={() => handleItemClick(item.id)}
            whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
            whileTap={{ scale: 0.98 }}
          >
            <item.icon size={20} />
            <span className="ml-4 font-medium">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <>
      {desktopSidebar}
      {mobileMenuToggle}
      {mobileSidebar}
    </>
  );
};

export default Sidebar;
