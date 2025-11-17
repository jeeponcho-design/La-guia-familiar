
import React from 'react';
import { TranscriptEntry } from '../types';
import { IconUser, IconNexus, IconSystem } from './Icons';

interface ConversationProps {
  transcript: TranscriptEntry[];
  isSessionActive: boolean;
}

const Message: React.FC<{ entry: TranscriptEntry }> = ({ entry }) => {
  const isUser = entry.speaker === 'user';
  const isModel = entry.speaker === 'model';
  const isSystem = entry.speaker === 'system';

  const containerClasses = `flex items-start gap-3 max-w-xl ${
    isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'
  } ${isSystem ? 'max-w-full justify-center' : ''}`;

  const bubbleClasses = `p-3 rounded-2xl shadow ${
    isUser
      ? 'bg-cyan-600 text-white rounded-br-none'
      : isModel
      ? 'bg-slate-700 text-slate-200 rounded-bl-none'
      : 'bg-transparent text-slate-500 text-sm text-center italic'
  }`;

  const Icon = isUser ? IconUser : isModel ? IconNexus : IconSystem;

  return (
    <div className={containerClasses}>
      {!isSystem && (
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isUser ? 'bg-slate-600' : 'bg-cyan-500'
        }`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      )}
      <div className={bubbleClasses}>
        <p className="whitespace-pre-wrap">{entry.text}</p>
      </div>
    </div>
  );
};


export const Conversation: React.FC<ConversationProps> = ({ transcript, isSessionActive }) => {
  return (
    <div className="container mx-auto space-y-6">
      {transcript.map((entry, index) => (
        <Message key={index} entry={entry} />
      ))}
      {isSessionActive && (
         <div className="flex justify-center pt-4">
            <div className="flex items-center gap-2 text-slate-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Listening...</span>
            </div>
         </div>
      )}
    </div>
  );
};
