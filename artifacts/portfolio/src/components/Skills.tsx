import React from 'react';
import { Code2, Database, Layout, Terminal, Server, Braces, Cpu, GitBranch, Zap, Globe } from 'lucide-react';

const skills = [
  { name: 'Python', description: 'Primary language', icon: <Terminal size={18} className="text-blue-500" /> },
  { name: 'JavaScript', description: 'ES6+', icon: <Braces size={18} className="text-yellow-500" /> },
  { name: 'React', description: 'UI development', icon: <Layout size={18} className="text-cyan-500" /> },
  { name: 'Vite', description: 'Build tooling', icon: <Zap size={18} className="text-purple-500" /> },
  { name: 'Tailwind CSS', description: 'Utility-first', icon: <Code2 size={18} className="text-teal-500" /> },
  { name: 'FastAPI', description: 'Python backend', icon: <Server size={18} className="text-green-500" /> },
  { name: 'Node.js', description: 'JS runtime', icon: <Cpu size={18} className="text-lime-600" /> },
  { name: 'Express.js', description: 'Web framework', icon: <Globe size={18} className="text-gray-600 dark:text-gray-400" /> },
  { name: 'Git & GitHub', description: 'Version control', icon: <GitBranch size={18} className="text-orange-500" /> },
  { name: 'Groq / LLMs', description: 'AI & Prompt Eng.', icon: <Database size={18} className="text-indigo-500" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Technical Skills</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg font-light">
            Technologies and tools I work with to build AI-powered products.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default"
            >
              <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                {skill.icon}
              </div>
              <h3 className="text-gray-900 dark:text-white font-semibold mb-1 text-center text-sm">{skill.name}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
