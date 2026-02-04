'use client';

import { useState, useEffect } from 'react';
import { User, Code, Palette, Briefcase } from 'lucide-react';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function AboutSection() {
  const { getSection } = usePortfolioData();
  const aboutSection = getSection('about');

  const [aboutData] = useState({
    title: 'About Me',
    content: 'I am a passionate web developer and graphic designer with a keen eye for detail and a love for creating beautiful, functional digital experiences.',
    stats: [
      { number: '5+', label: 'Years Experience' },
      { number: '50+', label: 'Projects Completed' },
      { number: '30+', label: 'Happy Clients' },
      { number: '15+', label: 'Awards Won' }
    ]
  });

  const skills = [
    { icon: Code, title: 'Web Development', description: 'Building responsive, performant web applications with modern technologies' },
    { icon: Palette, title: 'Graphic Design', description: 'Creating stunning visuals and user interfaces that delight users' },
    { icon: Briefcase, title: 'UI/UX Design', description: 'Designing intuitive user experiences with focus on usability' },
    { icon: User, title: 'Consulting', description: 'Providing expert advice on digital strategy and implementation' }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {aboutSection?.title || aboutData.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {aboutSection?.content || aboutData.content}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {aboutData.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-slate-700 p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                <skill.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {skill.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
