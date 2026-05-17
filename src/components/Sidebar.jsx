export default function Sidebar({ nodes, onSelect }) {
  const items = nodes.filter(n =>
    ['Domain', 'Program', 'Policy', 'Procedure', 'RegulatoryClause'].includes(n.label)
  );

  return (
    <aside className="sidebar">
      <h3>Ontology</h3>
      {items.map(node => (
        <button key={node.id} onClick={() => onSelect(node)}>
          {node.label}: {node.name}
        </button>
      ))}
    </aside>
  );
}
