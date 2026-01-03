import React from 'react';

const Header = () => {
  return (
    <div className="border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-[#111318]">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 text-slate-900 dark:text-white">
            <div className="size-8 rounded bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-[20px]">dns</span>
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-tight">DevOps Console</h2>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors" href="#">Dashboard</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors" href="#">Deployments</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors" href="#">Incidents</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors" href="#">Settings</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          {/* Environment Switcher */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
            <button className="px-3 py-1.5 rounded bg-white dark:bg-slate-700 shadow-sm text-xs font-bold text-primary">Production</button>
            <button className="px-3 py-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400">Staging</button>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#111318]"></span>
            </button>
            <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden cursor-pointer bg-center bg-cover" data-alt="User profile avatar" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDlsmCkgTRngHbwLwc1Sg9vH3Ivd_1WiCWIL6uyarkL11LIl5wKqVxmKW6sCB6QP7o_f_5Jzn89acINFv7yNlJhDqBaoUBsCCK1SC98j5E4vQimxejlOhAyZNQOetV6E4Stsr94SyR-FE3MIIfh31FmwTpMV9kwtNQA0OFkAvaZcL2D9EBI51z3Sk4u-5MSZe-dF5b8CJR4RXUHSWvPbdqZUC38W5qtUGmkPnwS5uonpbk5YW44horuKvQIQqkVn4VByxhICCQrn4g')"}}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
