import React from 'react';
import { BookOpen } from 'lucide-react';

const education = [
  {
    id: 1,
    institution: "State University",
    degree: "B.S. Computer Science",
    period: "Aug 2022 – May 2026",
    description: "Relevant Coursework: Data Structures, Algorithms, Web Development, Database Systems. Dean's List Fall 2022 - Spring 2024."
  },
  {
    id: 2,
    institution: "City College",
    degree: "A.S. Information Technology",
    period: "Aug 2020 – May 2022",
    description: "Graduated with Honors. Focused on foundational programming concepts, computer architecture, and introductory software engineering."
  }
];

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <BookOpen size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Education</h2>
        </div>

        <div className="grid gap-6">
          {education.map((item) => (
            <div 
              key={item.id} 
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-start gap-6 hover:shadow-md transition-shadow"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.degree}</h3>
                <h4 className="text-lg text-gray-700 font-medium mb-4">{item.institution}</h4>
                <p className="text-gray-500 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="shrink-0 text-right md:text-left">
                <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-600 font-medium text-sm rounded-full">
                  {item.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
