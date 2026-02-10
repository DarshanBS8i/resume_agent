import React from 'react';
import { ChatInterface } from './components/ChatInterface';
import { RESUME } from './data/resume';

const App: React.FC = () => {
  return (
    <div className="h-screen w-full bg-black relative z-10">
      <ChatInterface resumeData={RESUME} />
    </div>
  );
};

export default App;