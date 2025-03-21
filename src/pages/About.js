import React from 'react';
import { motion } from 'framer-motion';

const About = ({ darkMode }) => {
  return (
    <div className={`min-h-screen py-16 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-4">About Me</h1>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={`rounded-lg overflow-hidden shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} p-1`}>
              <img 
                src="https://via.placeholder.com/600x800" 
                alt="Mehedi Hasan" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold mb-6">Mehedi Hasan</h2>
            <h3 className="text-xl text-blue-600 dark:text-blue-400 mb-6">MERN Stack Developer</h3>
            
            <p className="mb-6 text-lg">
              I am a passionate web developer with expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js). 
              With a strong foundation in JavaScript and modern web technologies, I create responsive and user-friendly 
              web applications that deliver exceptional user experiences.
            </p>
            
            <p className="mb-8 text-lg">
              My journey in web development started 5 years ago, and I've since worked on various projects ranging from 
              e-commerce platforms to content management systems. I'm constantly learning and adapting to new technologies 
              to stay at the forefront of web development.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <h4 className="font-bold mb-2">Name:</h4>
                <p>Mehedi Hasan</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Email:</h4>
                <p>mehedi@example.com</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Location:</h4>
                <p>Dhaka, Bangladesh</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Availability:</h4>
                <p>Full-time</p>
              </div>
            </div>

            <a 
              href="/resume.pdf" 
              download 
              className="px-8 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors inline-block"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Experience & Education</h2>
          
          <div className={`rounded-xl p-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <div className="space-y-8">
              {/* Timeline items */}
              {[
                {
                  title: "Senior Web Developer",
                  company: "Tech Solutions Ltd.",
                  period: "2022 - Present",
                  description: "Leading development of web applications using MERN stack. Managing a team of 5 developers and implementing best practices."
                },
                {
                  title: "Web Developer",
                  company: "Digital Innovations Inc.",
                  period: "2020 - 2022",
                  description: "Developed responsive websites and web applications using React.js, Node.js, and MongoDB. Collaborated with design team to implement UI/UX improvements."
                },
                {
                  title: "Junior Developer",
                  company: "WebCraft Agency",
                  period: "2018 - 2020",
                  description: "Assisted in the development of client websites using HTML, CSS, JavaScript, and React.js. Participated in code reviews and team meetings."
                },
                {
                  title: "BSc in Computer Science",
                  company: "University of Technology",
                  period: "2014 - 2018",
                  description: "Graduated with honors. Specialized in web technologies and software development."
                }
              ].map((item, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-blue-600">
                  <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-blue-600"></div>
                  <div className="mb-1 text-xl font-bold">{item.title}</div>
                  <div className="flex justify-between mb-2">
                    <span className="text-blue-600 dark:text-blue-400">{item.company}</span>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.period}</span>
                  </div>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
