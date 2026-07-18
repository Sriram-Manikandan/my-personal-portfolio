import React from 'react';
import { MapPin, Mail, GraduationCap, Clock } from 'lucide-react';

const infoCards = [
  {
    icon: <MapPin className="text-primary" size={20} />,
    label: "Location",
    value: "San Francisco, CA"
  },
  {
    icon: <Mail className="text-primary" size={20} />,
    label: "Email",
    value: "alex.j@example.com"
  },
  {
    icon: <GraduationCap className="text-primary" size={20} />,
    label: "Degree",
    value: "B.S. Computer Science"
  },
  {
    icon: <Clock className="text-primary" size={20} />,
    label: "Availability",
    value: "Summer 2025"
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-start">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Me
            </h2>
            <div className="space-y-4 text-gray-600 text-lg font-light leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <p>
                Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.
              </p>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoCards.map((card, idx) => (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    {card.icon}
                  </div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">{card.label}</h3>
                  <p className="text-gray-900 font-semibold">{card.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
