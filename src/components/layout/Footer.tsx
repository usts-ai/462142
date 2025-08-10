import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FiGithub, href: '#', label: 'GitHub' },
    { icon: FiMail, href: '#', label: 'Email' },
  ];

  return (
    <motion.footer 
      className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8 mt-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full p-2 mr-3">
                <FiTwitter className="text-white text-xl" />
              </div>
              <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                VoipConnect
              </h2>
            </div>
            <p className="text-gray-300 max-w-md">
              Solution de softphone SIP professionnelle basée sur WebRTC, pour des appels VoIP sécurisés directement depuis votre navigateur.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold">Liens rapides</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Fonctionnalités', 'Tarification', 'Documentation', 'API', 'Assistance', 'Blog'].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold">Restons connectés</h3>
            <p className="text-gray-300">
              Inscrivez-vous à notre newsletter pour recevoir les dernières mises à jour et actualités.
            </p>
            <div className="flex mt-2 space-x-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="bg-gray-700 hover:bg-blue-600 text-white rounded-full p-2 transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <link.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} VoipConnect. Tous droits réservés.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-white text-sm"
              whileHover={{ color: '#3b82f6' }}
            >
              Confidentialité
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-white text-sm"
              whileHover={{ color: '#3b82f6' }}
            >
              Conditions d'utilisation
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-white text-sm"
              whileHover={{ color: '#3b82f6' }}
            >
              Cookies
            </motion.a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
