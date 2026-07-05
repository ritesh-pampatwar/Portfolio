import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card py-12 border-t border-card relative mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-bold mb-4">
            <span className="text-primary">&lt;</span>
            Portfolio
            <span className="text-primary"> /&gt;</span>
          </h2>
          <p className="text-textMain/70 text-sm leading-relaxed">
            Building scalable web applications and solving real-world problems with modern technologies.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 text-textMain">Quick Links</h3>
          <ul className="flex flex-col gap-2">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                }} className="text-textMain/70 hover:text-primary transition-colors text-sm">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 text-textMain">Connect</h3>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-textMain hover:text-primary hover:-translate-y-1 transition-all">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-textMain hover:text-primary hover:-translate-y-1 transition-all">
              <FaLinkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-textMain hover:text-primary hover:-translate-y-1 transition-all">
              <FaTwitter size={20} />
            </a>
            <a href="mailto:email@example.com" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-textMain hover:text-primary hover:-translate-y-1 transition-all">
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 text-textMain">Contact</h3>
          <p className="text-textMain/70 text-sm mb-2">San Francisco, CA</p>
          <p className="text-textMain/70 text-sm mb-2">hello@example.com</p>
          <p className="text-textMain/70 text-sm">+1 (555) 123-4567</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-background flex flex-col md:flex-row justify-between items-center">
        <p className="text-textMain/50 text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-sky-500 transition-colors focus:outline-none"
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
