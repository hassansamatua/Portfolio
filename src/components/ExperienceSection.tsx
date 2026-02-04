'use client';

import { useState, useEffect } from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState([
    {
      id: 1,
      company: 'Tech Solutions Inc.',
      position: 'Senior Full Stack Developer',
      description: 'Lead development of enterprise web applications, mentor junior developers, and architect scalable solutions.',
      startDate: '2022-01',
      endDate: 'Present',
      currentJob: true,
      location: 'San Francisco, CA',
      achievements: [
        'Increased application performance by 40%',
        'Led team of 5 developers',
        'Implemented CI/CD pipeline'
      ]
    },
    {
      id: 2,
      company: 'Digital Creative Agency',
      position: 'Web Developer & UI/UX Designer',
      description: 'Designed and developed responsive websites for various clients, focusing on user experience and modern design principles.',
      startDate: '2020-06',
      endDate: '2021-12',
      currentJob: false,
      location: 'New York, NY',
      achievements: [
        'Designed 20+ client websites',
        'Improved user engagement by 60%',
        'Won 3 design awards'
      ]
    },
    {
      id: 3,
      company: 'StartupHub',
      position: 'Junior Web Developer',
      description: 'Assisted in developing and maintaining web applications for startup clients, gained experience in agile development.',
      startDate: '2019-03',
      endDate: '2020-05',
      currentJob: false,
      location: 'Austin, TX',
      achievements: [
        'Contributed to 10+ projects',
        'Learned modern web technologies',
        'Participated in code reviews'
      ]
    }
  ]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My professional journey and the companies I've worked with
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center mb-4 md:justify-end">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                        <Briefcase className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {exp.position}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4 md:justify-end">
                      <Calendar size={16} className="mr-2" />
                      <span className="mr-4">
                        {formatDate(exp.startDate)} - {exp.currentJob ? 'Present' : formatDate(exp.endDate)}
                      </span>
                      <MapPin size={16} className="mr-2" />
                      <span>{exp.location}</span>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li
                          key={achievementIndex}
                          className="flex items-start text-gray-600 dark:text-gray-400 md:justify-end"
                        >
                          <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.currentJob && (
                      <div className="mt-4 inline-block">
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm rounded-full font-medium">
                          Currently Working
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-slate-900"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
