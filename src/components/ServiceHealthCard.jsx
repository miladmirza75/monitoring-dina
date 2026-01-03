import React from 'react';

const ServiceHealthCard = ({ name, version, uptime, latency, status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'healthy':
        return {
          dotColor: 'bg-green-500',
          shadow: 'shadow-[0_0_8px_rgba(34,197,94,0.6)]',
          borderColor: 'border-slate-200 dark:border-slate-800',
          hoverBorderColor: 'hover:border-primary/50',
          textColor: 'group-hover:text-primary',
          sparklineColor: 'bg-primary/20'
        };
      case 'warning':
        return {
          dotColor: 'bg-amber-500',
          shadow: 'shadow-[0_0_8px_rgba(245,158,11,0.6)] animate-pulse',
          borderColor: 'border-amber-200 dark:border-amber-900/30',
          hoverBorderColor: 'hover:border-amber-500/50',
          textColor: 'group-hover:text-amber-500',
          sparklineColor: 'bg-amber-500/20'
        };
      default:
        return {};
    }
  };

  const { dotColor, shadow, borderColor, hoverBorderColor, textColor, sparklineColor } = getStatusStyles();

  return (
    <div className={`bg-white dark:bg-[#1c1f27] p-5 rounded-lg border ${borderColor} ${hoverBorderColor} shadow-sm transition-colors cursor-pointer group`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`size-2 rounded-full ${dotColor} ${shadow}`}></div>
          <h4 className={`font-bold text-slate-900 dark:text-white ${textColor} transition-colors`}>{name}</h4>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{version}</span>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Uptime</p>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{uptime}</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Latency</p>
          <p className={`text-sm font-semibold ${status === 'warning' ? 'text-amber-600 dark:text-amber-500' : 'text-slate-700 dark:text-slate-200'}`}>{latency}</p>
        </div>
      </div>
      {/* Mini Sparkline visualization */}
      <div className="h-8 flex items-end gap-1 w-full opacity-50">
        <div className={`w-full ${sparklineColor} h-[40%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[60%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[50%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[70%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[45%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[80%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[60%] rounded-sm`}></div>
        <div className={`w-full ${sparklineColor} h-[30%] rounded-sm`}></div>
      </div>
    </div>
  );
};

export default ServiceHealthCard;
