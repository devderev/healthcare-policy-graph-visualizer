export default function ChatPanel({ nodes, onSelect }) {
  const clause = nodes.find(n => n.label === 'RegulatoryClause');

  return (
    <div className="chat-panel">
      <h3>AI Compliance Assistant</h3>
      <div className="chat-message">
        Hand Hygiene Policy appears compliant with cited regulation.
      </div>
      {clause && (
        <button onClick={() => onSelect(clause)}>
          Cite: {clause.name}
        </button>
      )}
    </div>
  );
}
