import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FEATURE_LIST } from '../data/agentchainFeatures';
import { useFlow } from '../store/FlowContext';
import Sidebar from './Sidebar';
import FlowCanvas from './FlowCanvas';
import PropertiesPanel from './PropertiesPanel';

// Convert features to microservices format
const MICROSERVICES = FEATURE_LIST.map(feature => ({
  id: feature.id,
  name: feature.label,
  icon: feature.icon,
  description: feature.help,
  status: 'active',
  group: feature.group,
  module: feature.module,
}));

export default function MicroservicesPanel() {
  const { savedFlows, loadFlow, createNewFlow } = useFlow();
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [canvasOpen, setCanvasOpen] = useState(false);

  const filteredServices = MICROSERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase());
    const matchesGroup = selectedGroup === 'all' || service.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  const groups = ['all', ...new Set(MICROSERVICES.map(s => s.group))];

  const handleCreateAgent = () => {
    createNewFlow();
    setCanvasOpen(true);
  };

  const handleLoadAgent = (flow) => {
    loadFlow(flow);
    setCanvasOpen(true);
  };

  // If canvas is open, show the canvas workspace
  if (canvasOpen) {
    return (
      <div className="agent-studio-workspace">
        <Sidebar />
        <div className="agent-studio-canvas">
          <div className="canvas-header">
            <button 
              className="btn-back" 
              onClick={() => setCanvasOpen(false)}
            >
              ← Back to Microservices
            </button>
          </div>
          <div style={{ flex: 1, position: 'relative' }}>
            <FlowCanvas />
          </div>
        </div>
        <PropertiesPanel />
      </div>
    );
  }

  return (
    <div className="microservices-container">
      <div className="microservices-sidebar">
        <div className="microservices-header">
          <h2>Microservices</h2>
        </div>

        <div className="microservices-search">
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="microservices-groups">
          {groups.map(group => (
            <button
              key={group}
              className={`group-filter ${selectedGroup === group ? 'active' : ''}`}
              onClick={() => setSelectedGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="microservices-list">
          {filteredServices.map(service => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`microservice-item ${selectedService?.id === service.id ? 'selected' : ''}`}
                onClick={() => setSelectedService(service)}
              >
                <div className="microservice-icon">
                  <Icon size={18} />
                </div>
                <div className="microservice-info">
                  <div className="microservice-name">{service.name}</div>
                  <div className="microservice-desc">{service.description}</div>
                </div>
                <div className={`microservice-status ${service.status}`}>
                  <div className="status-dot" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="microservices-content">
        {selectedService ? (
          <div className="microservice-details">
            <div className="microservice-details-header">
              {(() => {
                const Icon = selectedService.icon;
                return <Icon size={24} />;
              })()}
              <h3>{selectedService.name}</h3>
              <span className={`status-badge ${selectedService.status}`}>
                {selectedService.status}
              </span>
            </div>

            <div className="microservice-section">
              <h4>Description</h4>
              <p>{selectedService.module?.description || selectedService.description}</p>
            </div>

            {/* Special handling for Agent Studio */}
            {selectedService.id === 'studio' && (
              <>
                <div className="microservice-section">
                  <button className="btn-create-agent" onClick={handleCreateAgent}>
                    <Plus size={18} />
                    Create New Agent
                  </button>
                </div>

                {savedFlows.length > 0 && (
                  <div className="microservice-section">
                    <h4>Your Agents</h4>
                    <div className="agents-list">
                      {savedFlows.map((flow) => (
                        <div 
                          key={flow.id} 
                          className="agent-card"
                          onClick={() => handleLoadAgent(flow)}
                        >
                          <div className="agent-card-header">
                            <div className="agent-name">{flow.name}</div>
                            <div className="agent-version">v{flow.version}</div>
                          </div>
                          <div className="agent-meta">
                            <span>{flow.nodes?.length || 0} nodes</span>
                            <span>•</span>
                            <span>{new Date(flow.savedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {selectedService.module?.steps && (
              <div className="microservice-section">
                <h4>How it Works</h4>
                <div className="steps-list">
                  {selectedService.module.steps.map((step, idx) => (
                    <div key={idx} className="step-item">
                      <div className="step-number">{idx + 1}</div>
                      <div className="step-content">
                        <div className="step-title">{step[0]}</div>
                        <div className="step-desc">{step[1]}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedService.module?.tabs && (
              <div className="microservice-section">
                <h4>Available Tabs</h4>
                <div className="tabs-list">
                  {selectedService.module.tabs.map((tab, idx) => (
                    <span key={idx} className="tab-badge">{tab}</span>
                  ))}
                </div>
              </div>
            )}

            {selectedService.module?.rows && selectedService.id !== 'studio' && (
              <div className="microservice-section">
                <h4>Recent Activity</h4>
                <div className="activity-table">
                  {selectedService.module.rows.map((row, idx) => (
                    <div key={idx} className="activity-row">
                      <div className="activity-name">{row.name}</div>
                      <div className="activity-status">{row.status}</div>
                      <div className="activity-owner">{row.owner}</div>
                      <div className="activity-updated">{row.updated}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedService.id !== 'studio' && (
              <div className="microservice-section">
                <button className="btn-primary">
                  {selectedService.module?.primaryAction || 'Configure Service'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="microservice-empty">
            <h3>Select a Microservice</h3>
            <p>Choose a service from the left panel to view details and configure</p>
          </div>
        )}
      </div>
    </div>
  );
}
