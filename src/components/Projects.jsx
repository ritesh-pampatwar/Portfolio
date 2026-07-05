import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    title: 'StudyNotion',
    description: 'A complete MERN-based EdTech platform where instructors can create courses and students can purchase and learn online.',
    image: '/studynotion.png',
    techStack: ['React', 'NodeJS', 'Express', 'MongoDB', 'Redux', 'Tailwind'],
    features: ['Authentication & OTP', 'Course Management', 'Razorpay Integration', 'Rating & Reviews', 'Cloudinary integration'],
    github: 'https://github.com',
    live: 'https://live-demo.com'
  },
  {
    title: 'Portfolio Website',
    description: 'Modern responsive personal portfolio website showcasing projects, skills, and experience with a clean dark theme.',
    image: '/portfolio.png',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite', 'EmailJS'],
    features: ['Fully Responsive', 'Smooth Animations', 'Dark Theme', 'Contact Form'],
    github: 'https://github.com',
    live: 'https://live-demo.com'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background relative border-t border-card/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden border border-card hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 transition-all group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.github} target="_blank" rel="noreferrer" className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-textMain hover:text-accent hover:scale-110 transition-all">
                    <FaGithub size={24} />
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-textMain hover:text-accent hover:scale-110 transition-all">
                    <FaExternalLinkAlt size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-textMain mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-textMain/70 text-sm mb-4 flex-1">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-textMain/50 uppercase tracking-wider mb-2">Key Features</h4>
                  <ul className="text-sm text-textMain/80 space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-accent text-xs">▹</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-background">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-background text-primary text-xs font-medium rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
