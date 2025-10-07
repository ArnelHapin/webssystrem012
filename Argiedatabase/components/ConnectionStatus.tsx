import React from 'react';

type ConnectionStatusType = 'connecting' | 'live' | 'offline' | 'error';

interface ConnectionStatusProps {
  status: ConnectionStatusType;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ status }) => {
  const statusConfig = {
    connecting: {
      text: 'Connecting to Live Feed...',
      dotClass: 'bg-yellow-500 animate-spin',
      textClass: 'text-yellow-400',
    },
    live: {
      text: 'Live Data',
      dotClass: 'bg-green-500 animate-pulse',
      textClass: 'text-green-400',
    },
    offline: {
      text: 'Connection Offline',
      dotClass: 'bg-gray-500',
      textClass: 'text-gray-400',
    },
    error: {
      text: 'Connection Error',
      dotClass: 'bg-red-500',
      textClass: 'text-red-400',
    },
  };

  const { text, dotClass, textClass } = statusConfig[status];

  return (
    <div className="flex items-center justify-center gap-2 mt-4" aria-live="polite">
      <div className={`rounded-full h-2.5 w-2.5 ${dotClass}`}></div>
      <span className={`text-sm font-medium ${textClass}`}>{text}</span>
    </div>
  );
};

export default ConnectionStatus;
