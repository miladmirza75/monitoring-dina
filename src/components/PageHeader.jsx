import React from 'react';

const PageHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Services Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 text-base max-w-2xl">Real-time monitoring of service health, versioning, and active deployment pipelines.</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
          <span className="material-symbols-outlined text-lg">refresh</span>
          <span>Refresh</span>
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all">
          <span className="material-symbols-outlined text-lg">rocket_launch</span>
          <span>New Deployment</span>
        </button>
      </div>
    </div>
  );
};

export default PageHeader;
