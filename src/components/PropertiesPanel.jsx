import { useFlow } from '../store/FlowContext';

export default function PropertiesPanel() {
  const { selectedNode, setSelectedNode, updateNodeData, deleteNode, duplicateNode } = useFlow();

  if (!selectedNode) {
    return <div className="properties-panel hidden" />;
  }

  const { data, id } = selectedNode;

  const renderField = (field) => {
    const value = data.values?.[field.key] ?? field.default ?? '';

    if (field.type === 'checkbox') {
      return (
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => updateNodeData(id, field.key, e.target.checked)}
          />
          <span>{field.label}</span>
        </label>
      );
    }

    if (field.type === 'select') {
      return (
        <select
          value={value}
          onChange={(e) => updateNodeData(id, field.key, e.target.value)}
        >
          {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      );
    }

    if (field.type === 'textarea') {
      return (
        <textarea
          value={value}
          onChange={(e) => updateNodeData(id, field.key, e.target.value)}
          placeholder={field.default || `Enter ${field.label.toLowerCase()}...`}
          rows={4}
        />
      );
    }

    return (
      <input
        type={field.type === 'password' ? 'password' : field.type === 'number' ? 'number' : 'text'}
        value={value}
        onChange={(e) => updateNodeData(id, field.key, e.target.value)}
        placeholder={field.default || `Enter ${field.label.toLowerCase()}...`}
      />
    );
  };

  return (
    <div className="properties-panel">
      <div className="panel-header">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>{data.icon}</span> {data.nodeId} {data.label.replace(`${data.nodeId} `, '')}
        </h3>
        <button className="panel-close" onClick={() => setSelectedNode(null)}>✕</button>
      </div>

      <div className="panel-content">
        <div className="panel-section">
          <div className="panel-section-title">Node Info</div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <span className="node-badge" style={{ background: `${data.color}20`, color: data.color }}>
              {data.priority}
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              ID: {id.slice(0, 8)}
            </span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {data.desc}
          </p>
        </div>

        <div className="panel-section">
          <div className="panel-section-title">Service Contract</div>
          <div className="contract-grid">
            <div>
              <span>Stage</span>
              <strong>{data.stage}</strong>
            </div>
            <div>
              <span>Input From</span>
              <strong>{data.inputFrom}</strong>
            </div>
            <div>
              <span>Output To</span>
              <strong>{data.outputTo}</strong>
            </div>
          </div>
        </div>

        <div className="panel-section">
          <div className="panel-section-title">Capabilities</div>
          <ul className="capability-list">
            {data.capabilities?.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>

        <div className="panel-section">
          <div className="panel-section-title">Configuration</div>
          {data.fields?.map(field => (
            <div className="panel-field" key={field.key}>
              {field.type !== 'checkbox' && (
                <label>
                  {field.label} {field.required && <span style={{ color: 'var(--error)' }}>*</span>}
                </label>
              )}
              {renderField(field)}
            </div>
          ))}
          {(!data.fields || data.fields.length === 0) && (
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              No configuration needed for this node.
            </p>
          )}
        </div>

        <div className="panel-section">
          <div className="panel-section-title">Actions</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="topbar-btn" onClick={() => duplicateNode(id)} style={{ flex: 1 }}>
              📋 Duplicate
            </button>
            <button className="topbar-btn" onClick={() => { deleteNode(id); setSelectedNode(null); }}
              style={{ flex: 1, borderColor: 'rgba(239,68,68,0.3)', color: 'var(--error)' }}>
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
