import React from 'react';
import { Code2, Database, Layout, Terminal, Server, Braces, Binary, FileCode2, Blocks, Cpu } from 'lucide-react';

const skills = [
  { name: 'React', description: 'Advanced UI', icon: <Blocks size={18} className="text-blue-500" /> },
  { name: 'JavaScript', description: 'ES6+', icon: <Braces size={18} className="text-yellow-500" /> },
  { name: 'Python', description: 'Data & Scripting', icon: <Terminal size={18} className="text-blue-400" /> },
  { name: 'Java', description: 'Backend', icon: <Binary size={18} className="text-red-500" /> },
  { name: 'C++', description: 'Systems', icon: <Cpu size={18} className="text-indigo-500" /> },
  { name: 'HTML5', description: 'Semantic Markup', icon: <Layout size={18} className="text-orange-500" /> },
  { name: 'CSS3', description: 'Styling', icon: <FileCode2 size={18} className="text-blue-400" /> },
  { name: 'Tailwind CSS', description: 'Utility-first', icon: <Code2 size={18} className="text-cyan-400" /> },
  { name: 'Git', description: 'Version Control', icon: <Server size={18} className="text-gray-700" /> },
  { name: 'SQL', description: 'Databases', icon: <Database size={18} className="text-emerald-500" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            Technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="group flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default"
            >
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                {skill.icon}
              </div>
              <h3 className="text-gray-900 font-semibold mb-1">{skill.name}</h3>
              <p className="text-xs text-gray-500 text-center">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
