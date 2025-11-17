
import React from 'react';
import { IconMic, IconStop, IconLoader } from './Icons';

interface ControlsProps {
  isSessionActive: boolean;
  isConnecting: boolean;
  onStart: () => void;
  onStop: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isSessionActive, isConnecting, onStart, onStop }) => {
  const handleClick = () => {
    if (isSessionActive) {
      onStop();
    } else {
      onStart();
    }
  };

  const getButtonContent = () => {
    if (isConnecting) {
      return (
        <>
          <IconLoader className="w-6 h-6 animate-spin" />
          <span>Connecting...</span>
        </>
      );
    }
    if (isSessionActive) {
      return (
        <>
          <IconStop className="w-6 h-6" />
          <span>Stop Session</span>
        </>
      );
    }
    return (
      <>
        <IconMic className="w-6 h-6" />
        <span>Start Session</span>
      </>
    );
  };
  
  const buttonClasses = `
    flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4
    ${isConnecting ? 'bg-slate-500 text-white cursor-not-allowed' : ''}
    ${isSessionActive ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-400' : ''}
    ${!isSessionActive && !isConnecting ? 'bg-cyan-500 text-white hover:bg-cyan-600 focus:ring-cyan-300 transform hover:scale-105' : ''}
  `;

  return (
    <button
      onClick={handleClick}
      disabled={isConnecting}
      className={buttonClasses}
    >
      {getButtonContent()}
    </button>
  );
};
