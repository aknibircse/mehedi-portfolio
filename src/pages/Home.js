import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = ({ darkMode }) => {
  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hi, I'm <span className="text-blue-600 dark:text-blue-400">Mehedi Hasan</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-4xl font-semibold mb-6">
              MERN Stack Web Developer
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              I build modern, responsive web applications using 
              <span className="text-blue-600 dark:text-blue-400"> MongoDB</span>, 
              <span className="text-green-600 dark:text-green-400"> Express</span>, 
              <span className="text-blue-400"> React</span>, and 
              <span className="text-green-500 dark:text-green-300"> Node.js</span>.
            </p>
          </motion.div>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Link 
              to="/projects" 
              className="px-8 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              View My Work
            </Link>
            <Link 
              to="/contact" 
              className={`px-8 py-3 rounded-md font-medium border-2 ${
                darkMode 
                  ? 'border-gray-700 hover:border-gray-600' 
                  : 'border-gray-300 hover:border-gray-400'
              } transition-colors`}
            >
              Contact Me
            </Link>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 0.8, duration: 1.5, repeat: Infinity }}
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </motion.div>
      </section>
      
      {/* Skills Section */}
      <section className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              My Skills
            </motion.h2>
            <motion.div 
              className="w-20 h-1 bg-blue-600 mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            ></motion.div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'MongoDB', icon: '🍃', color: 'green' },
              { name: 'Express.js', icon: '⚡', color: 'gray' },
              { name: 'React.js', icon: '⚛️', color: 'blue' },
              { name: 'Node.js', icon: '🟢', color: 'green' },
              { name: 'JavaScript', icon: '🟨', color: 'yellow' },
              { name: 'HTML5', icon: '🌐', color: 'orange' },
              { name: 'CSS3', icon: '🎨', color: 'blue' },
              { name: 'Tailwind CSS', icon: '🌊', color: 'teal' }
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                className={`p-6 rounded-lg text-center ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                } transition-colors`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="text-4xl mb-3">{skill.icon}</div>
                <h3 className="font-medium">{skill.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
