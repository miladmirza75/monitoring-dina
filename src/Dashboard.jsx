import React from 'react';
import Header from './components/Header';
import PageHeader from './components/PageHeader';
import StatCard from './components/StatCard';
import PipelineCard from './components/PipelineCard';
import ServiceHealthCard from './components/ServiceHealthCard';

const Dashboard = () => {
  const pipelineSteps = [
    { name: 'Build', status: 'completed', duration: '1m 20s', icon: 'check' },
    { name: 'Test', status: 'completed', duration: '4m 12s', icon: 'check' },
    { name: 'Integration', status: 'running', duration: 'Running...', icon: 'sync' },
    { name: 'Deploy', status: 'pending', duration: 'Pending', icon: 'rocket' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-6 py-8">
        <PageHeader />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="System Health" value="99.98%" change="0.01%" changeType="positive" icon="check_circle" iconBgColor="text-green-500" />
          <StatCard title="Active Services" value="14/14" subText="Stable" icon="dns" iconBgColor="text-primary" />
          <StatCard title="Avg Latency" value="45ms" change="5%" changeType="negative" icon="timelapse" iconBgColor="text-amber-500" />
          <StatCard title="Error Rate" value="0.02%" subText="Normal" icon="warning" iconBgColor="text-red-500" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Pipelines</h3>
              <a className="text-primary text-sm font-semibold hover:underline" href="#">View All History</a>
            </div>
            <PipelineCard
              status="active"
              serviceName="payment-service"
              branch="feat/stripe-integration"
              commit="#a1b2c3d"
              triggeredBy="Sarah"
              time="2 mins ago"
              avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDRiFfNFqgNZIw0kk98WAVOubg8cVRGVD1Y1w2enOu8QErLc26NrV87cLm3LAbxqSLcrJsUM8DOhNvt_eRV9yR5d4OMRMYb4xSnWyKyOY64rjc7oOAi3Ax7JAnGzpcudl9BD-VIACg_il_9T7xYq7QmlcJR46Gzm06ih9MWEZ89dAmwDxpA6TzjTuGnINKW5E6XjRQxf-5jB6U7YCZ0ERZrNU3VVVRisXVPdDbPK8JHTF8Tf6zj9Y8fqbfTrNyFMePfHQ1gGNtYPC4"
              steps={pipelineSteps}
            />
            <PipelineCard
              status="failed"
              serviceName="auth-service"
              branch="fix/oauth-token"
              commit="#9f8e7d6"
              triggeredBy="Mike"
              time="45 mins ago"
              avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBYwnWuIU_qAm-NL0EDP4_ozKf3vNs04sZjjTQToiExcbRf4z96m6TigQI8j3LkA03xYcggfmDiQBs6uAaefFW5NkTuDv0ypTvsGBXT0lSLmR7ueNPLWr6e1vCeRz163HAD0bQfvdT85Pomu2-IwOja3ppjU8tdJD5x2FviGtI-mQCFVAJw1xf21UrCbF-IdMoEzR3PSsYHcnTLU5gScbiPge3ePQTkAV7wGhjWdy3xi2Me82_cbyTWWkiX9iXDFsiJX3aZU0FFFvs"
              error="Error: Module 'crypto-js' not found in package.json at line 42."
            />
            <PipelineCard
              status="success"
              serviceName="notification-worker"
              branch="chore/update-deps"
              commit="#b2c3d4e"
            />
          </div>
          <div className="xl:col-span-1 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Service Health</h3>
              <div className="flex gap-2">
                <button className="size-8 flex items-center justify-center rounded bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-primary">
                  <span className="material-symbols-outlined text-lg">grid_view</span>
                </button>
                <button className="size-8 flex items-center justify-center rounded bg-transparent text-slate-400 hover:text-slate-300">
                  <span className="material-symbols-outlined text-lg">list</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">
              <ServiceHealthCard status="healthy" name="API Gateway" version="v2.4.0" uptime="99.99%" latency="24ms" />
              <ServiceHealthCard status="healthy" name="User Auth" version="v1.8.2" uptime="99.95%" latency="120ms" />
              <ServiceHealthCard status="warning" name="Payments" version="v3.0.1" uptime="98.50%" latency="850ms" />
              <ServiceHealthCard status="healthy" name="Search Engine" version="v1.1.0" uptime="99.99%" latency="56ms" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
