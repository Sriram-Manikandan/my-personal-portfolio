import React from 'react';
import { BookOpen } from 'lucide-react';

const education = [
  {
    id: 1,
    institution: 'Kalvium — Work-Integrated B.Tech CSE Program',
    degree: 'B.Tech in Computer Science & Engineering (AI Specialization)',
    period: '2023 – Present',
    description:
      'Currently in 2nd year of a work-integrated B.Tech program built in partnership with AICTE & UGC-accredited universities. Curriculum co-designed with tech leaders from Google, Microsoft, Amazon, PhonePe, and Zerodha. Real-world learning from Semester 1 — daily sprints, industry workflows, and live project deployments.',
  },
  {
    id: 2,
    institution: 'CBSE Board — Chennai, Tamil Nadu',
    degree: 'Higher Secondary Certificate (Class XII)',
    period: 'Completed 2023',
    description:
      'Scored 82.4% in the CBSE Class XII board examinations. Developed strong foundations in Mathematics and Computer Science, which laid the groundwork for pursuing an AI-specialization engineering degree.',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <BookOpen size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Education</h2>
        </div>

        <div className="grid gap-6">
          {education.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col md:flex-row md:items-start gap-6 hover:shadow-md transition-shadow"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{item.degree}</h3>
                <h4 className="text-base text-gray-700 dark:text-gray-300 font-medium mb-4">{item.institution}</h4>
                <p className="text-gray-500 dark:text-gray-400 font-light leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
              <div className="shrink-0 text-right md:text-left">
                <span className="inline-block px-4 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium text-sm rounded-full">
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
