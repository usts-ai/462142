import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhoneCall, FiX, FiMic, FiMicOff, FiVolume2, FiVolumeX } from 'react-icons/fi';
import Button from '../ui/Button';
import Card from '../ui/Card';

const Dialpad: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isCallActive, setIsCallActive] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState<number>(0);
  
  const dialpadButtons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '*', '0', '#'
  ];
  
  const handleButtonClick = (value: string) => {
    if (!isCallActive) {
      setPhoneNumber(prev => prev + value);
    }
  };
  
  const handleDelete = () => {
    setPhoneNumber(prev => prev.slice(0, -1));
  };
  
  const handleCall = () => {
    if (phoneNumber.trim() && !isCallActive) {
      setIsCallActive(true);
      // Mock call duration timer
      const timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
      
      // Cleanup on component unmount
      return () => clearInterval(timer);
    } else if (isCallActive) {
      handleEndCall();
    }
  };
  
  const handleEndCall = () => {
    setIsCallActive(false);
    setCallDuration(0);
    setIsMuted(false);
    setIsSpeakerOn(false);
  };
  
  const formatCallDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  };
  
  const buttonVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <Card className="p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Numéroteur</h3>
        
        {isCallActive && (
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="inline-flex h-3 w-3 mr-2">
              <span className="animate-ping absolute h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
              <span className="relative rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-700">{formatCallDuration(callDuration)}</span>
          </motion.div>
        )}
      </div>
      
      {/* Phone number input */}
      <div className="relative mb-5">
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Entrez un numéro..."
          disabled={isCallActive}
          className="w-full py-3 px-4 text-xl text-center font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
        />
        {phoneNumber && !isCallActive && (
          <motion.button 
            onClick={handleDelete}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiX size={20} />
          </motion.button>
        )}
      </div>

      {/* Dialpad */}
      <motion.div 
        className="grid grid-cols-3 gap-3 mb-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {dialpadButtons.map((btn) => (
          <motion.button
            key={btn}
            onClick={() => handleButtonClick(btn)}
            disabled={isCallActive}
            className="h-14 rounded-full bg-white border border-gray-200 shadow-sm text-xl font-medium text-gray-800 hover:bg-gray-50 hover:border-gray-300 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            variants={buttonVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {btn}
          </motion.button>
        ))}
      </motion.div>
      
      {/* Call controls */}
      <div className="flex justify-center space-x-3">
        {isCallActive ? (
          <>
            <motion.button 
              onClick={() => setIsMuted(!isMuted)}
              className={`p-3 rounded-full ${isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMuted ? <FiMicOff size={20} /> : <FiMic size={20} />}
            </motion.button>
            
            <motion.button 
              onClick={handleEndCall}
              className="px-8 py-3 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <FiPhoneCall size={20} />
            </motion.button>
            
            <motion.button 
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              className={`p-3 rounded-full ${isSpeakerOn ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSpeakerOn ? <FiVolume2 size={20} /> : <FiVolumeX size={20} />}
            </motion.button>
          </>
        ) : (
          <Button 
            variant="primary" 
            onClick={handleCall} 
            className="px-8 py-3 rounded-full flex items-center justify-center"
            disabled={!phoneNumber.trim()}
          >
            <FiPhoneCall className="mr-2" size={18} />
            Appeler
          </Button>
        )}
      </div>
    </Card>
  );
};

export default Dialpad;
