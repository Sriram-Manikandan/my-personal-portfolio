import React from 'react';
import { MapPin, Mail, GraduationCap, Clock } from 'lucide-react';

const infoCards = [
  {
    icon: <MapPin className="text-primary" size={20} />,
    label: 'Location',
    value: <>Chennai, Tamil Nadu,<br />India</>,
  },
  {
    icon: <Mail className="text-primary" size={20} />,
    label: 'Email',
    value: <>sriramsthoughts<br />@gmail.com</>,
  },
  {
    icon: <GraduationCap className="text-primary" size={20} />,
    label: 'Degree',
    value: <>B.Tech CSE<br />(AI Specialization)</>,
  },
  {
    icon: <Clock className="text-primary" size={20} />,
    label: 'Availability',
    value: 'Open to Internships',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-start">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              About Me
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 text-lg font-light leading-relaxed">
              <p>
                I'm a second-year Computer Science & AI undergraduate at Kalvium — a work-integrated B.Tech program
                built in partnership with tech leaders from Google, Microsoft, Amazon, and more. From day one, the
                curriculum has been grounded in real-world application: daily sprints, industry workflows, and live
                project deployments.
              </p>
              <p>
                I independently build AI-powered tools aimed at democratizing access to technology for students
                outside the elite academic pipeline. My current focus is on full-stack web applications that leverage
                large language models to solve real problems — with a deep interest in prompt engineering, product
                design, and user-centered development.
              </p>
              <p>
                Beyond code, I care about the broader impact of technology — global policy, sustainable development,
                and community building. I'm also a Carnatic vocalist and a C1 Advanced English speaker certified by
                the British Council.
              </p>
              <p className="font-medium text-primary dark:text-primary">
                Interested in pursuing data science.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    {card.icon}
                  </div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{card.label}</h3>
                  <p className="text-gray-900 dark:text-white font-semibold text-sm break-all leading-snug">
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
