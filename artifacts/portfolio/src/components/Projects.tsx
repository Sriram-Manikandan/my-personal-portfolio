import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Task Manager Pro',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    image: 'https://placehold.co/600x400/e2e8f0/64748b?text=Task+Manager+Pro',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    github: '#',
    demo: '#'
  },
  {
    title: 'E-Commerce Dashboard',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    image: 'https://placehold.co/600x400/e2e8f0/64748b?text=Dashboard',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Weather Forecast App',
    description: 'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit.',
    image: 'https://placehold.co/600x400/e2e8f0/64748b?text=Weather+App',
    tags: ['React Native', 'Redux', 'Weather API'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Algorithm Visualizer',
    description: 'Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam aliquet eleifend nibh.',
    image: 'https://placehold.co/600x400/e2e8f0/64748b?text=Algorithm+Visualizer',
    tags: ['JavaScript', 'Canvas API', 'Algorithms'],
    github: '#',
    demo: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            A selection of my recent work and side projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 sm:h-64 overflow-hidden bg-gray-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-6 font-light leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-auto">
                  <a 
                    href={project.github}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                  >
                    <Github size={18} /> Source Code
                  </a>
                  <a 
                    href={project.demo}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors ml-auto"
                  >
                    Live Demo <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
