import { useEffect } from 'react';
import { FlowProvider, useFlow } from './store/FlowContext';
import ChatPanel from './components/ChatPanel';
import ToastContainer from './components/ToastContainer';
import Dashboard from './components/Dashboard';
import FeatureWorkspace from './components/FeatureWorkspace';
import MicroservicesPanel from './components/MicroservicesPanel';
import { Moon, Sun } from 'lucide-react';

function AppLayout() {
  const { theme, setTheme, currentView, activeFeature } = useFlow();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('agentic_builder_theme', theme);
  }, [theme]);

  if (currentView === 'dashboard') {
    return (
      <div className="app-root">
        <Dashboard />
        <ToastContainer />
      </div>
    );
  }

  if (currentView === 'feature') {
    return (
      <div className="app-root">
        <FeatureWorkspace key={activeFeature} />
        <ToastContainer />
      </div>
    );
  }

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <div className="app-root">
      <div className="app-layout-new">
        <div className="app-header">
          <div className="app-logo">
            <div className="logo-icon">iP</div>
            <div className="logo-text">
              <span className="logo-brand">iProcess</span>
              <span className="logo-subtitle">Agentic Builder</span>
            </div>
          </div>

          <div className="app-header-title">
            <h1>Microservices</h1>
          </div>

          <div className="app-header-actions">
            <button 
              className="theme-toggle" 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title="Toggle theme"
            >
              <ThemeIcon size={18} />
            </button>
          </div>
        </div>

        <div className="app-content">
          <MicroservicesPanel />
        </div>

        <ChatPanel />
      </div>
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <FlowProvider>
      <AppLayout />
    </FlowProvider>
  );
}
