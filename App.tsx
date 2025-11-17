
import React, { useEffect, useRef } from 'react';
import { useNexusCounselor } from './hooks/useNexusCounselor';
import { Conversation } from './components/Conversation';
import { Controls } from './components/Controls';
import { IconNexus } from './components/Icons';

const App: React.FC = () => {
  const { 
    isSessionActive, 
    isConnecting, 
    transcript, 
    startSession, 
    stopSession 
  } = useNexusCounselor();
  
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
    }
  }, [transcript]);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans">
      <header className="p-4 border-b border-slate-700 shadow-md">
        <div className="container mx-auto flex items-center gap-4">
          <IconNexus className="w-10 h-10 text-cyan-400" />
          <div>
            <h1 className="text-xl font-bold text-slate-100">Consejero Nexus</h1>
            <p className="text-sm text-slate-400">Your AI guide for constructive conversations.</p>
          </div>
        </div>
      </header>
      
      <main ref={conversationRef} className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
        <Conversation transcript={transcript} isSessionActive={isSessionActive} />
      </main>

      <footer className="p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700">
        <div className="container mx-auto flex flex-col items-center justify-center">
          <Controls 
            isSessionActive={isSessionActive} 
            isConnecting={isConnecting}
            onStart={startSession} 
            onStop={stopSession} 
          />
           <p className="text-xs text-slate-500 mt-3 text-center">
            Click the button to start the session. Your conversation is private. For serious issues, please consult a professional.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
