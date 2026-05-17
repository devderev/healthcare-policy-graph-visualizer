const STATUSES = ['Compliant', 'Gap', 'ExceedsRegulation'];

export default function GapPanel({ nodes, onSelect }) {
  return (
    <div className="gap-panel">
      <h3>Gap Analysis</h3>
      <div className="gap-columns">
        {STATUSES.map(status => (
          <div key={status} className="gap-column">
            <h4>{status}</h4>
            {nodes
              .filter(n => n.label === status)
              .map(node => (
                <button key={node.id} onClick={() => onSelect(node)}>
                  {node.name}
                </button>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
