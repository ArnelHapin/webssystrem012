
import React from 'react';
import Spinner from './Spinner';

interface InsightsPanelProps {
  statusFacts: string[];
  paymentFacts: string[];
  isLoading: boolean;
  onGenerate: () => void;
  error: string | null;
}

const SparkleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M10.868 2.884c.321.64.321 1.393 0 2.034l-1.37 2.74a.5.5 0 00.434.742h2.74c.733 0 1.393.321 2.034 0 .64-.321.962-.971.962-1.616 0-.645-.322-1.295-.962-1.616l-2.74-1.37a.5.5 0 00-.742.434v2.74zm-3.736 0c-.321.64-.321 1.393 0 2.034l1.37 2.74a.5.5 0 01-.434.742H5.322c-.733 0-1.393.321-2.034 0-.64-.321-.962-.971-.962-1.616 0-.645.322-1.295.962-1.616l2.74-1.37a.5.5 0 01.742.434v2.74zM9.132 17.116c-.321-.64-.321-1.393 0-2.034l1.37-2.74a.5.5 0 00-.434-.742H7.322c-.733 0-1.393-.321-2.034 0-.64.321-.962.971-.962 1.616 0 .645.322 1.295.962 1.616l2.74 1.37a.5.5 0 00.742-.434v-2.74zm3.736 0c.321-.64.321-1.393 0-2.034l-1.37-2.74a.5.5 0 01.434-.742h2.74c.733 0 1.393.321 2.034 0 .64-.321.962-.971.962-1.616 0-.645-.322-1.295-.962-1.616l-2.74-1.37a.5.5 0 01-.742.434v-2.74z" clipRule="evenodd" />
    </svg>
);

const FactList: React.FC<{ title: string; facts: string[] }> = ({ title, facts }) => {
  if (facts.length === 0) return null;
  return (
    <div>
      <h3 className="text-md font-semibold text-gray-400 mb-2">{title}</h3>
      <ul className="space-y-3 pl-1">
        {facts.map((fact, index) => (
          <li key={index} className="flex items-start gap-3 text-gray-300">
            <span className="text-pink-400 mt-1 text-xs">&#9670;</span>
            <span>{fact}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const InsightsPanel: React.FC<InsightsPanelProps> = ({ statusFacts, paymentFacts, isLoading, onGenerate, error }) => {
  const hasFacts = statusFacts.length > 0 || paymentFacts.length > 0;

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-700 flex flex-col h-full">
      <h2 className="text-xl font-bold text-gray-200 mb-4 flex items-center gap-2">
        <SparkleIcon className="h-6 w-6 text-yellow-400"/>
        AI-Powered Insights
      </h2>

      <div className="flex-grow space-y-4 overflow-y-auto pr-2">
        {error && !isLoading && (
          <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-sm">{error}</div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Spinner />
            <p className="mt-3">Generating insights for charts...</p>
          </div>
        ) : hasFacts ? (
          <div className="space-y-6">
            <FactList title="About Order Status" facts={statusFacts} />
            <FactList title="About Payment Methods" facts={paymentFacts} />
          </div>
        ) : !error && (
          <div className="flex items-center justify-center h-full text-gray-500 text-center">
            Click the button to generate interesting facts about your data.
          </div>
        )}
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:from-pink-700 hover:to-orange-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <Spinner /> Analyzing...
          </>
        ) : (
          <>
            <SparkleIcon className="h-5 w-5"/>
            Generate Insights
          </>
        )}
      </button>
    </div>
  );
};

export default InsightsPanel;
