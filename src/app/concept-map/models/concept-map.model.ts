export type NodeTone = 'root' | 'core' | 'section' | 'leaf';

export interface MapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone: NodeTone;
}

export interface MapLink {
  from: string;
  to: string;
  label: string;
  curve?: 'straight' | 'left' | 'right';
}

export interface ConceptMapData {
  nodes: MapNode[];
  links: MapLink[];
  width: number;
  height: number;
}

export interface PositionedNode {
  node: MapNode;
  cx: number;
  cy: number;
  w: number;
  h: number;
}

export interface LinkPath {
  link: MapLink;
  d: string;
  midX: number;
  midY: number;
}

export interface ConceptMapMeta {
  id: string;
  data: ConceptMapData;
  title: string;
  subtitle: string;
  badge: string;
}
