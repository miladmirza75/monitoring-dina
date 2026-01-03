import React from 'react';

const PipelineCard = ({ status, serviceName, branch, commit, triggeredBy, time, avatar, steps, error }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'active':
        return {
          borderColor: 'border-primary',
          iconContainerBg: 'bg-primary/10',
          iconColor: 'text-primary',
          iconName: 'webhook',
        };
      case 'failed':
        return {
          borderColor: 'border-red-500',
          iconContainerBg: 'bg-red-500/10',
          iconColor: 'text-red-500',
          iconName: 'bug_report',
        };
      case 'success':
        return {
          borderColor: 'border-green-500',
          iconContainerBg: 'bg-green-500/10',
          iconColor: 'text-green-500',
          iconName: 'verified',
        };
      default:
        return {};
    }
  };

  const { borderColor, iconContainerBg, iconColor, iconName } = getStatusStyles();

  return (
    <div className={`bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm relative overflow-hidden ${status !== 'active' ? 'opacity-80 hover:opacity-100 transition-opacity' : ''}`}>
      <div className={`absolute top-0 left-0 w-1 h-full ${borderColor.replace('border-', 'bg-')}`}></div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div className={`size-10 rounded ${iconContainerBg} flex items-center justify-center ${iconColor} flex-shrink-0`}>
            <span className="material-symbols-outlined">{iconName}</span>
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">{serviceName}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs px-2 py-0.5 rounded font-mono">{branch}</span>
              <span className="text-slate-400 text-xs">•</span>
              <span className="text-slate-500 text-xs font-mono">{commit}</span>
            </div>
          </div>
        </div>
        {triggeredBy && (
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="size-8 rounded-full ring-2 ring-white dark:ring-[#1c1f27] bg-center bg-cover" style={{ backgroundImage: `url('${avatar}')` }}></div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">Triggered by {triggeredBy}</p>
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{time}</p>
            </div>
          </div>
        )}
      </div>
      {status === 'active' && (
        <div className="relative pt-2">
          <div className="absolute top-[14px] left-4 right-4 h-0.5 bg-slate-200 dark:bg-slate-700 -z-0"></div>
          <div className="grid grid-cols-4 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center gap-2 text-center group/step">
                <div className={`size-8 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-[#1c1f27] ${step.status === 'completed' ? 'bg-green-500 text-white' : step.status === 'running' ? 'bg-primary text-white animate-pulse' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                  <span className={`material-symbols-outlined text-sm ${step.status === 'running' ? 'animate-spin' : ''}`}>{step.icon}</span>
                </div>
                <span className={`text-xs ${step.status === 'pending' ? 'font-medium text-slate-400 dark:text-slate-500' : 'font-bold text-slate-700 dark:text-white'} ${step.status === 'running' ? 'text-primary' : ''}`}>{step.name}</span>
                <span className={`text-[10px] ${step.status === 'running' ? 'text-primary font-medium' : 'text-slate-500'}`}>{step.duration}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {status === 'failed' && (
        <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-900/30 text-sm text-red-700 dark:text-red-400">
          <span className="material-symbols-outlined text-lg">error</span>
          <span className="font-medium">Build Failed:</span>
          <span className="truncate">{error}</span>
          <button className="ml-auto text-xs font-bold underline hover:no-underline">View Logs</button>
        </div>
      )}
      {status === 'success' && (
        <div className="flex items-center justify-end">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold">
            <span className="size-1.5 rounded-full bg-green-500"></span>
            Deployed
          </span>
        </div>
      )}
    </div>
  );
};

export default PipelineCard;
