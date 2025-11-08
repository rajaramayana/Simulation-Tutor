
import React, { useState } from 'react';
import { SyllabusTopic, ChatMessage } from './types';
import Header from './components/Header';
import SyllabusPanel from './components/SyllabusPanel';
import ContentPanel from './components/ContentPanel';
import ChatPanel from './components/ChatPanel';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<SyllabusTopic | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: 'model',
      parts: 'Hello! I am your AI tutor for Simulation and Modeling. Select a topic from the syllabus or ask me a question.',
    },
  ]);
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(true);

  const handleTopicSelect = (topic: SyllabusTopic) => {
    setSelectedTopic(topic);
    if (window.innerWidth < 768) {
      setIsSyllabusOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header onToggleSyllabus={() => setIsSyllabusOpen(!isSyllabusOpen)} />
      <main className="flex flex-1 overflow-hidden">
        <SyllabusPanel
          isOpen={isSyllabusOpen}
          onTopicSelect={handleTopicSelect}
          selectedTopic={selectedTopic}
        />
        <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
          <ContentPanel selectedTopic={selectedTopic} />
          <ChatPanel chatHistory={chatHistory} setChatHistory={setChatHistory} />
        </div>
      </main>
    </div>
  );
};

export default App;
