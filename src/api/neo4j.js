import neo4j from 'neo4j-driver';

const driver = neo4j.driver(
  import.meta.env.VITE_NEO4J_URI,
  neo4j.auth.basic(
    import.meta.env.VITE_NEO4J_USERNAME,
    import.meta.env.VITE_NEO4J_PASSWORD
  )
);

export async function fetchGraph() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (n)
      OPTIONAL MATCH (n)-[r]->(m)
      RETURN collect(DISTINCT n) AS nodes,
             collect(DISTINCT r) AS relationships,
             collect(DISTINCT m) AS targets
    `);

    const record = result.records[0];

    const rawNodes = [
      ...record.get('nodes'),
      ...record.get('targets').filter(Boolean)
    ];

    const uniqueNodes = new Map();

    rawNodes.forEach(node => {
      uniqueNodes.set(node.elementId, {
        id: node.elementId,
        label: node.labels[0],
        name: node.properties.name || node.properties.title || node.properties.clause_id,
        properties: node.properties
      });
    });

    const links = record
      .get('relationships')
      .filter(Boolean)
      .map(rel => ({
        source: rel.startNodeElementId,
        target: rel.endNodeElementId,
        type: rel.type
      }));

    return {
      nodes: Array.from(uniqueNodes.values()),
      links
    };
  } finally {
    await session.close();
  }
}

export async function closeDriver() {
  await driver.close();
}
