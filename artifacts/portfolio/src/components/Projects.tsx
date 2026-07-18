import React from 'react';
import { ExternalLink } from 'lucide-react';

const REPOS_URL = 'https://github.com/Sriram-Manikandan?tab=repositories';

const projects = [
  {
    title: 'IntelliProject',
    description:
      'An AI-powered full-stack web application that generates tailored software project ideas for students using large language models. Built end-to-end independently — from backend architecture to frontend UI — with prompt engineering, retry/fallback mechanisms, and a responsive React interface.',
    image: 'https://placehold.co/600x400/dbeafe/3b82f6?text=IntelliProject',
    tags: ['React', 'FastAPI', 'LLM', 'Prompt Engineering'],
    status: 'live',
  },
  {
    title: 'MediGuide',
    description:
      'An AI-powered medical guidance tool built at Hackerz 2026, a national-level technical symposium, under the Build A Bot programme. Delivered a fully working prototype given only the prompt "MediGuide" within a strict time limit, using Claude AI, Streamlit, and CSS.',
    image: 'https://placehold.co/600x400/dcfce7/22c55e?text=MediGuide',
    tags: ['Claude AI', 'Streamlit', 'Python', 'CSS'],
    status: 'hackathon',
  },
  {
    title: 'AI Study Companion',
    description:
      'A planned tool to help students break down complex topics into digestible explanations using LLMs. Designed with accessibility in mind — built for learners outside the elite academic pipeline who lack access to quality tutoring resources.',
    image: 'https://placehold.co/600x400/fef9c3/eab308?text=Coming+Soon',
    tags: ['React', 'Groq API', 'Node.js', 'Tailwind CSS'],
    status: 'in-progress',
  },
  {
    title: 'Developer Portfolio',
    description:
      'This portfolio website — a clean, responsive single-page React application showcasing projects, skills, and experience. Built with Vite and Tailwind CSS with a focus on performance, accessibility, and a minimalist professional aesthetic.',
    image: 'https://placehold.co/600x400/f3e8ff/a855f7?text=Portfolio',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    status: 'live',
  },
];

const otherProjects = ['whack-a-mole', 'DINO', 'node-weather-cli'];

const statusBadge: Record<string, { label: string; className: string }> = {
  live: { label: 'Live', className: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' },
  hackathon: { label: 'Hackathon', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' },
  'in-progress': { label: 'In Progress', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' },
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg font-light">
            Things I've built — from hackathon prototypes to independent full-stack products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 mb-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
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
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 font-light leading-relaxed flex-1 text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Repos link for featured projects */}
        <div className="text-center mb-20">
          <a
            href={REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all repositories on GitHub <ExternalLink size={14} />
          </a>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Other Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {otherProjects.map((name) => (
              <div
                key={name}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 px-6 py-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <p className="font-semibold text-gray-800 dark:text-gray-100 font-mono text-sm">{name}</p>
              </div>
            ))}
          </div>
          <a
            href={REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all repositories on GitHub <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
