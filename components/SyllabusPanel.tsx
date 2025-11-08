
import React, { useState, useMemo } from 'react';
import { SYLLABUS_DATA } from '../constants';
import { SyllabusTopic, SyllabusUnit } from '../types';
import { ChevronDownIcon, ChevronRightIcon, SearchIcon } from './icons/Icons';

interface SyllabusPanelProps {
  isOpen: boolean;
  onTopicSelect: (topic: SyllabusTopic) => void;
  selectedTopic: SyllabusTopic | null;
}

const SyllabusPanel: React.FC<SyllabusPanelProps> = ({ isOpen, onTopicSelect, selectedTopic }) => {
  const [expandedUnits, setExpandedUnits] = useState<string[]>(SYLLABUS_DATA.map(u => u.unit));
  const [searchTerm, setSearchTerm] = useState('');

  const toggleUnit = (unit: string) => {
    setExpandedUnits((prev) =>
      prev.includes(unit) ? prev.filter((u) => u !== unit) : [...prev, unit]
    );
  };

  const filteredData = useMemo(() => {
    if (!searchTerm) return SYLLABUS_DATA;
    const lowercasedFilter = searchTerm.toLowerCase();
    
    return SYLLABUS_DATA.map(unit => {
      const filteredTopics = unit.topics.filter(topic => 
        topic.title.toLowerCase().includes(lowercasedFilter) || 
        topic.subtopics.some(sub => sub.toLowerCase().includes(lowercasedFilter))
      );
      return { ...unit, topics: filteredTopics };
    }).filter(unit => unit.topics.length > 0);
  }, [searchTerm]);

  return (
    <aside
      className={`absolute md:relative z-10 md:z-auto w-full max-w-xs md:w-80 lg:w-96 flex-shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 transition-transform duration-300 ease-in-out h-full flex flex-col`}
    >
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold">Syllabus Outline</h2>
        <div className="relative mt-2">
          <input
            type="text"
            placeholder="Search topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        <ul>
          {filteredData.map((unit) => (
            <li key={unit.unit} className="my-1">
              <button
                onClick={() => toggleUnit(unit.unit)}
                className="w-full flex items-center justify-between p-2 text-left font-semibold text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <span>{unit.unit}</span>
                {expandedUnits.includes(unit.unit) ? <ChevronDownIcon /> : <ChevronRightIcon />}
              </button>
              {expandedUnits.includes(unit.unit) && (
                <ul className="pl-4 mt-1 border-l-2 border-blue-200 dark:border-blue-800">
                  {unit.topics.map((topic) => (
                    <li key={topic.title}>
                      <button
                        onClick={() => onTopicSelect(topic)}
                        className={`w-full text-left p-2 my-0.5 rounded-md transition-colors duration-150 ${
                          selectedTopic?.title === topic.title
                            ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        {topic.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default SyllabusPanel;
