import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'IntelliProject',
    description: 'An AI-powered full-stack web application that generates tailored software project ideas for students using large language models. Built end-to-end independently — from backend architecture to frontend UI — with a focus on real-world usability. Features prompt engineering, retry/fallback mechanisms, and a responsive React interface.',
    image: 'https://placehold.co/600x400/dbeafe/3b82f6?text=IntelliProject',
    tags: ['React', 'FastAPI', 'LLM', 'Prompt Engineering'],
    github: 'https://github.com/Sriram-Manikandan',
    demo: '#',
    status: 'live'
  },
  {
    title: 'MediGuide',
    description: 'An AI-powered medical guidance tool built at Hackerz 2026, a national-level technical symposium, under the Build A Bot programme. Delivered a fully working prototype within a strict time limit given only the prompt "MediGuide". Built using Claude AI, Streamlit, and CSS under competitive hackathon conditions.',
    image: 'https://placehold.co/600x400/dcfce7/22c55e?text=MediGuide',
    tags: ['Claude AI', 'Streamlit', 'Python', 'CSS'],
    github: 'https://github.com/Sriram-Manikandan',
    demo: '#',
    status: 'hackathon'
  },
  {
    title: 'AI Study Companion',
    description: 'A planned tool to help students break down complex topics into digestible explanations using LLMs. Designed with an emphasis on accessibility — built for learners outside the elite academic pipeline who lack access to quality tutoring resources.',
    image: 'https://placehold.co/600x400/fef9c3/eab308?text=Coming+Soon',
    tags: ['React', 'Groq API', 'Node.js', 'Tailwind CSS'],
    github: '#',
    demo: '#',
    status: 'in-progress'
  },
  {
    title: 'Developer Portfolio',
    description: 'This portfolio website, built as a clean, responsive single-page application showcasing projects, skills, and experience. Crafted with React, Vite, and Tailwind CSS with a focus on performance, accessibility, and a minimalist professional aesthetic.',
    image: 'https://placehold.co/600x400/f3e8ff/a855f7?text=Portfolio',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/Sriram-Manikandan',
    demo: '#',
    status: 'live'
  }
];

const statusBadge: Record<string, { label: string; className: string }> = {
  live: { label: 'Live', className: 'bg-green-100 text-green-700' },
  hackathon: { label: 'Hackathon', className: 'bg-blue-100 text-blue-700' },
  'in-progress': { label: 'In Progress', className: 'bg-amber-100 text-amber-700' },
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            Things I've built — from hackathon prototypes to independent full-stack products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {project.status && (
                  <span className={`absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full ${statusBadge[project.status].className}`}>
                    {statusBadge[project.status].label}
                  </span>
                )}
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-6 font-light leading-relaxed flex-1 text-sm">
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
                    target="_blank"
                    rel="noopener noreferrer"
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
