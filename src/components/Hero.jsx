import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-primary text-xl font-medium mb-4">Hello, I am</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-textMain mb-4">
            Ritesh Pampatwar
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold text-textMain/90 mb-6 h-20 md:h-12">
            I AM
            <br className="md:hidden" />
            <span className="text-primary ml-0 md:ml-2">
              <Typewriter
                words={['MERN Stack Developer', 'Java Developer', 'Problem Solver'] , ['Software Development Engineer']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h3>
          <p className="text-textMain/70 text-lg mb-8 leading-relaxed max-w-lg">
            I am a passionate Software Development Engineer specializing in MERN Stack Development, Java, Data Structures & Algorithms, and modern web technologies. I enjoy building scalable web applications and solving real-world problems.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="px-6 py-3 bg-primary text-white font-medium rounded-md hover:bg-sky-500 hover:shadow-lg hover:shadow-primary/30 transition-all">
              Download Resume
            </a>
            <a href="#projects" className="px-6 py-3 border-2 border-primary text-primary font-medium rounded-md hover:bg-primary hover:text-white transition-all">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 bg-card border border-card text-textMain font-medium rounded-md hover:border-textMain/30 transition-all">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center mt-12 md:mt-0"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="relative bg-card rounded-full w-full h-full border-4 border-card overflow-hidden z-10 flex items-center justify-center shadow-2xl">
               <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
