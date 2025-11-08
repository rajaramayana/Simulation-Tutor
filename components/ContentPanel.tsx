
import React, { useState, useEffect } from 'react';
import { SyllabusTopic } from '../types';
import { generateExplanation } from '../services/geminiService';
import { BookOpenIcon, SparklesIcon } from './icons/Icons';

interface ContentPanelProps {
  selectedTopic: SyllabusTopic | null;
}

const ContentPanel: React.FC<ContentPanelProps> = ({ selectedTopic }) => {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTopic) {
      setIsLoading(true);
      setContent('');
      setError(null);
      generateExplanation(selectedTopic.title)
        .then((explanation) => {
          setContent(explanation);
        })
        .catch((err) => {
          console.error(err);
          setError('Failed to load explanation. Please try again.');
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [selectedTopic]);

  const renderMarkdown = (text: string) => {
    // Basic markdown to HTML conversion for demonstration
    const html = text
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')
      .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded-sm font-mono text-sm">$1</code>')
      .replace(/^- (.*$)/gim, '<li class="ml-6 list-disc">$1</li>')
      .replace(/\n/g, '<br />')
      .replace(/<br \/><li/g, '<li') // Fix extra space for lists
      .replace(/<\/li><br \/>/g, '</li>');

    return { __html: html };
  };

  return (
    <div className="flex-1 w-full md:w-1/2 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900">
      {isLoading && (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <SparklesIcon className="animate-pulse h-12 w-12 text-blue-500" />
          <p className="mt-4 text-lg">Generating explanation for</p>
          <p className="font-semibold text-xl text-blue-500 dark:text-blue-400">"{selectedTopic?.title}"</p>
          <p className="mt-2 text-sm text-gray-500">This may take a moment...</p>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-center h-full text-red-500">
          <p>{error}</p>
        </div>
      )}
      {content && !isLoading && (
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white border-b-2 border-blue-500 pb-2">{selectedTopic?.title}</h1>
          <div dangerouslySetInnerHTML={renderMarkdown(content)} />
        </div>
      )}
      {!selectedTopic && !isLoading && (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
          <BookOpenIcon className="w-16 h-16 mb-4" />
          <h2 className="text-2xl font-semibold">Welcome to the Syllabus Explorer</h2>
          <p className="mt-2 max-w-md">
            Select a topic from the syllabus on the left to see an AI-powered explanation.
            You can also ask questions in the chat panel on the right.
          </p>
        </div>
      )}
    </div>
  );
};

export default ContentPanel;
