import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import VideoAssembly from './components/VideoAssembly';
import ContentOptimization from './components/ContentOptimization';
import Distribution from './components/Distribution';
import Marketplace from './components/Marketplace';
import Collaboration from './components/Collaboration';
import Analytics from './components/Analytics';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Summer Campaign 2024',
      status: 'in-progress',
      creationDate: '2024-01-15',
      videoUrl: null,
      assets: []
    }
  ]);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard projects={projects} setActiveView={setActiveView} />;
      case 'video-assembly':
        return <VideoAssembly projects={projects} setProjects={setProjects} />;
      case 'content-optimization':
        return <ContentOptimization projects={projects} setProjects={setProjects} />;
      case 'distribution':
        return <Distribution projects={projects} />;
      case 'marketplace':
        return <Marketplace />;
      case 'collaboration':
        return <Collaboration projects={projects} setProjects={setProjects} />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard projects={projects} setActiveView={setActiveView} />;
    }
  };

  return (
    <AppShell activeView={activeView} setActiveView={setActiveView}>
      {renderActiveView()}
    </AppShell>
  );
}

export default App;