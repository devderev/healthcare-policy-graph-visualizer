import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const COLORS = {
  Policy: '#001f54',           // Navy
  Procedure: '#00897b',        // Teal
  RegulatoryClause: '#6a1b9a', // Purple (Regulation)
  Gap: '#e53935',              // Red
  Compliant: '#43a047',        // Green
  ExceedsRegulation: '#fb8c00',// Orange
  GapAnalysis: '#607d8b',
  Program: '#546e7a',
  Domain: '#78909c',
  SupportingDocument: '#8d6e63',
};

export default function GraphView({ data, selectedNode, onSelect }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !data.nodes.length) return;

    const width = ref.current.clientWidth;
    const height = ref.current.clientHeight;

    d3.select(ref.current).selectAll('*').remove();

    const svg = d3
      .select(ref.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .style('background', '#0b1020');

    const g = svg.append('g');

    svg.call(
      d3.zoom().on('zoom', (event) => {
        g.attr('transform', event.transform);
      })
    );

    const simulation = d3
      .forceSimulation(data.nodes)
      .force(
        'link',
        d3.forceLink(data.links).id((d) => d.id).distance(120)
      )
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = g
      .append('g')
      .selectAll('line')
      .data(data.links)
      .enter()
      .append('line')
      .attr('stroke', '#556')
      .attr('stroke-width', 1.5);

    const node = g
      .append('g')
      .selectAll('circle')
      .data(data.nodes)
      .enter()
      .append('circle')
      .attr('class', (d) =>
        selectedNode && d.id === selectedNode.id
          ? 'graph-node cited-node'
          : 'graph-node'
      )
      .attr('r', 10)
      .attr('fill', (d) => COLORS[d.label] || '#90a4ae')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', (d) =>
        selectedNode && d.id === selectedNode.id ? 3 : 1
      )
      .call(
        d3
          .drag()
          .on('start', dragStarted)
          .on('drag', dragged)
          .on('end', dragEnded)
      )
      .on('click', (_, d) => onSelect(d));

    node.append('title').text((d) => `${d.label}: ${d.name}`);

    const labels = g
      .append('g')
      .selectAll('text')
      .data(data.nodes)
      .enter()
      .append('text')
      .text((d) => d.name)
      .attr('fill', '#ffffff')
      .attr('font-size', 11)
      .attr('dx', 14)
      .attr('dy', 4);

    simulation.on('tick', () => {
      link
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      node
        .attr('cx', (d) => d.x)
        .attr('cy', (d) => d.y);

      labels
        .attr('x', (d) => d.x)
        .attr('y', (d) => d.y);
    });

    function dragStarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragEnded(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => simulation.stop();
  }, [data, selectedNode, onSelect]);

  return <div ref={ref} className="graph-view" />;
}