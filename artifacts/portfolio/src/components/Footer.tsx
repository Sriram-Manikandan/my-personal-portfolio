import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 md:py-16 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-5xl flex flex-col items-center text-center">

        <a href="#home" className="text-2xl font-bold tracking-tight mb-8">
          Sriram Manikandan<span className="text-primary">.</span>
        </a>

        <nav className="mb-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
          <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About</a>
          <a href="#skills" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Skills</a>
          <a href="#projects" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Projects</a>
          <a href="#experience" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Experience</a>
          <a href="#education" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Education</a>
          <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Contact</a>
        </nav>

        <div className="flex items-center gap-4 mb-8">
          <a
            href="https://github.com/Sriram-Manikandan"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <Twitter size={18} />
          </a>
        </div>

        <div className="w-full h-px bg-gray-800 mb-8 max-w-md"></div>

        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-md gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Sriram Manikandan. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

      </div>
    </footer>
  );
}
