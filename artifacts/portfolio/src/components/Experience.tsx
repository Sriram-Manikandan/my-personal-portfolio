import React from 'react';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    id: 1,
    company: "Hackerz — National-Level Technical Symposium",
    role: "Build A Bot Programme Participant",
    period: "February 9, 2026",
    description: "Competed in the Build A Bot programme at Hackerz 2026, a national-level technical symposium. Given the prompt 'MediGuide', independently designed and delivered a working AI-powered medical guidance tool within a strict time limit — using Claude AI, Streamlit, and CSS. Received a Certificate of Participation."
  },
  {
    id: 2,
    company: "Pre-College Technical Exposure",
    role: "Industry Meetups & Company Visits",
    period: "2021 – 2023",
    description: "Attended multiple technical meetups and company visits during the pre-college period, gaining early exposure to professional tech environments, engineering team workflows, and industry best practices. This early exposure shaped a real-world-first mindset toward building software."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <Briefcase size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Experience</h2>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-gray-100 text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2.5 h-2.5 bg-current rounded-full"></div>
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-gray-900 text-lg">{exp.role}</h3>
                  <span className="text-sm font-medium text-primary bg-primary/5 px-3 py-1 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>
                <div className="text-gray-700 font-medium mb-4">{exp.company}</div>
                <p className="text-gray-500 font-light text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
