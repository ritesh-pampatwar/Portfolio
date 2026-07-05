import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiJavascript, SiCplusplus, SiReact, SiTailwindcss, SiRedux, 
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiGit, 
  SiGithub, SiPostman, SiRender, SiVercel 
} from 'react-icons/si';
import { FaJava, FaHtml5, FaCss3Alt, FaDatabase, FaNetworkWired } from 'react-icons/fa';
import { BsCpu } from 'react-icons/bs';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', icon: FaJava, color: 'text-orange-500' },
      { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
      { name: 'SQL', icon: FaDatabase, color: 'text-blue-400' },
    ]
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: FaHtml5, color: 'text-orange-600' },
      { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-600' },
      { name: 'React', icon: SiReact, color: 'text-sky-400' },
      { name: 'Tailwind', icon: SiTailwindcss, color: 'text-teal-400' },
      { name: 'Redux', icon: SiRedux, color: 'text-purple-500' },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'NodeJS', icon: SiNodedotjs, color: 'text-green-500' },
      { name: 'ExpressJS', icon: SiExpress, color: 'text-gray-400' },
      { name: 'REST API', icon: FaNetworkWired, color: 'text-blue-400' },
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
      { name: 'MySQL', icon: SiMysql, color: 'text-blue-700' },
    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, color: 'text-red-500' },
      { name: 'GitHub', icon: SiGithub, color: 'text-white' },
      { name: 'VS Code', icon: BsCpu, color: 'text-blue-500' },
      { name: 'Postman', icon: SiPostman, color: 'text-orange-500' },
      { name: 'Render', icon: SiRender, color: 'text-gray-300' },
      { name: 'Vercel', icon: SiVercel, color: 'text-white' },
    ]
  },
  {
    title: 'Other',
    skills: [
      { name: 'OOP', icon: BsCpu, color: 'text-pink-400' },
      { name: 'DBMS', icon: FaDatabase, color: 'text-indigo-400' },
      { name: 'OS', icon: BsCpu, color: 'text-cyan-400' },
      { name: 'CN', icon: FaNetworkWired, color: 'text-blue-300' },
      { name: 'DSA', icon: BsCpu, color: 'text-emerald-400' },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-background relative border-t border-card/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-card rounded-2xl p-6 border border-card hover:border-secondary/50 transition-all shadow-lg"
            >
              <h3 className="text-xl font-semibold text-textMain mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex flex-col items-center justify-center p-4 bg-background/50 rounded-xl hover:bg-background hover:scale-105 hover:shadow-lg hover:shadow-secondary/20 transition-all group cursor-pointer"
                  >
                    <skill.icon className={`text-4xl mb-3 ${skill.color} group-hover:animate-bounce`} />
                    <span className="text-sm font-medium text-textMain/80 group-hover:text-textMain transition-colors text-center">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
