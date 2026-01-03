import React from 'react';

const StatCard = ({ title, value, change, changeType, icon, iconBgColor, subText }) => {
  const isPositive = changeType === 'positive';
  const changeColor = isPositive ? 'text-green-500' : 'text-orange-500';
  const arrowIcon = isPositive ? 'arrow_upward' : 'arrow_downward';

  return (
    <div className="bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
        <span className={`material-symbols-outlined ${iconBgColor}`}>{icon}</span>
      </div>
      <div className="flex items-end gap-3">
        <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
        {change && (
          <span className={`${changeColor} text-sm font-bold mb-1.5 flex items-center`}>
            <span className="material-symbols-outlined text-sm mr-0.5">{arrowIcon}</span>
            {change}
          </span>
        )}
        {subText && <span className="text-slate-400 text-sm font-medium mb-1.5">{subText}</span>}
      </div>
    </div>
  );
};

export default StatCard;
