import React from 'react';

interface ChartContainerProps {
  title: string;
  children: React.ReactNode;
  isUpdating?: boolean;
}

const ChartContainer: React.FC<ChartContainerProps> = ({ title, children, isUpdating }) => {
  return (
    <div className={`bg-gray-800/50 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border h-full flex flex-col transition-all duration-500 ease-in-out ${isUpdating ? 'shadow-blue-500/50 border-blue-500' : 'border-gray-700'}`}>
      <h2 className="text-xl font-bold text-gray-200 mb-4 text-center">{title}</h2>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
};

export default ChartContainer;
