import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const stats = [
  { label: 'Projects Completed', value: 5 },
  { label: 'Technologies Learned', value: 20 },
  { label: 'GitHub Repositories', value: 5 },
  { label: 'Coding Problems Solved', value: 100 },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-background relative border-t border-card/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-textMain mb-4">Professional Summary</h3>
            <p className="text-textMain/70 mb-6 leading-relaxed">
              I am a results-driven Software Development Engineer with a strong foundation in Data Structures and Algorithms. My expertise lies in designing and building scalable full-stack web applications using the MERN stack and Java ecosystem.
            </p>
            
            <h3 className="text-2xl font-semibold text-textMain mb-4">Career Objective</h3>
            <p className="text-textMain/70 mb-6 leading-relaxed">
              To leverage my technical skills and problem-solving abilities in a dynamic environment, contributing to innovative products while continuously growing as a software engineer.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-card p-6 rounded-lg border border-card hover:border-primary/30 transition-all">
                <h4 className="text-primary font-semibold mb-2">Education</h4>
                <p className="text-textMain">B.E Information Technology</p>
                <p className="text-textMain/60 text-sm"> SPPU, 2023 - 2027</p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-card hover:border-primary/30 transition-all">
                <h4 className="text-primary font-semibold mb-2">Experience</h4>
                <p className="text-textMain">Open to Opportunities</p>
                <p className="text-textMain/60 text-sm">Actively seeking roles</p>
              </div>
            </div>
          </motion.div>

          {/* Stats & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-card p-6 rounded-xl border border-card hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all text-center group">
                  <h4 className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />+
                  </h4>
                  <p className="text-textMain/80 font-medium text-sm uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-card p-6 rounded-xl border border-card hover:border-secondary/30 transition-all">
              <h4 className="text-xl font-semibold text-textMain mb-4">Key Achievements</h4>
              <ul className="space-y-3 text-textMain/70">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">▹</span>
                  Solved 100+ DSA problems across LeetCode, GFG.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">▹</span>
                  Open source contributor in several React ecosystems.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
