import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

const RESUME_URL =
  'https://d8it4huxumps7.cloudfront.net/uploads/profileData/files/1715983-52916973/6a5bbe9475068_sriram_manikandan_resume.pdf';

async function downloadResume() {
  try {
    const res = await fetch(RESUME_URL);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sriram_Manikandan_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    window.open(RESUME_URL, '_blank');
  }
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-center justify-center text-center px-6 min-h-[90vh]"
    >
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-gray-900 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#374151_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>

      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <div className="relative mb-8 -mt-8 md:-mt-12">
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 md:border-8 border-white dark:border-gray-800 shadow-xl">
            <img
              src="/sriram.jpeg"
              alt="Sriram Manikandan"
              className="w-full h-full object-cover object-top transform-gpu"
              style={{ imageRendering: 'high-quality' as any, WebkitBackfaceVisibility: 'hidden', backfaceVisibility: 'hidden' }}
            />
          </div>
          <div
            className="absolute bottom-2 right-2 md:bottom-4 md:right-4 w-10 h-10 md:w-12 md:h-12 bg-green-500 border-4 border-white dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm"
            title="Available for internships"
          >
            <div className="w-3 h-3 md:w-3.5 md:h-3.5 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
          Hi, I'm Sriram Manikandan. <br className="hidden md:block" />
          <span className="text-gray-400 dark:text-gray-500 font-medium">CS & AI Student</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl font-light leading-relaxed">
          A second-year Computer Science & AI undergrad at Kalvium, independently building AI-powered tools
          that make technology more accessible. Passionate about using software as a vehicle for real-world impact.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            Contact Me <ArrowRight size={16} />
          </a>
          <button
            onClick={downloadResume}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-8 py-3.5 text-sm font-semibold text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 transition-all duration-200"
          >
            <FileText size={16} /> Download Resume
          </button>
        </div>
      </div>
    </section>
  );
}
