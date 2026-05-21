import type {
  ConceptMapData,
  LinkPath,
  MapLink,
  MapNode,
  PositionedNode,
} from '../models/concept-map.model';

function nodeDims(node: MapNode): { w: number; h: number } {
  if (node.w && node.h) {
    return { w: node.w, h: node.h };
  }

  const lines = node.label.split('\n').length;
  const baseW = { root: 48, core: 40, section: 38, leaf: 28 }[node.tone];
  const baseH = { root: 14, core: 14, section: 12, leaf: 10 }[node.tone];
  const longestLine = Math.max(...node.label.split('\n').map((line) => line.length));
  const computedW = Math.max(baseW, longestLine * 2);

  return {
    w: computedW,
    h: baseH + (lines - 1) * 4,
  };
}

export function buildPositionedNodes(data: ConceptMapData): Record<string, PositionedNode> {
  const positioned: Record<string, PositionedNode> = {};

  for (const node of data.nodes) {
    const { w, h } = nodeDims(node);
    positioned[node.id] = { node, cx: node.x, cy: node.y, w, h };
  }

  return positioned;
}

function buildLinkPath(link: MapLink, positioned: Record<string, PositionedNode>): LinkPath | null {
  const from = positioned[link.from];
  const to = positioned[link.to];
  if (!from || !to) {
    return null;
  }

  let startX = from.cx;
  let startY = from.cy + from.h / 2;
  let endX = to.cx;
  let endY = to.cy - to.h / 2;

  if (to.cy < from.cy) {
    startY = from.cy - from.h / 2;
    endY = to.cy + to.h / 2;
  }

  if (Math.abs(to.cy - from.cy) < Math.max(from.h, to.h) * 0.6) {
    if (to.cx > from.cx) {
      startX = from.cx + from.w / 2;
      startY = from.cy;
      endX = to.cx - to.w / 2;
      endY = to.cy;
    } else {
      startX = from.cx - from.w / 2;
      startY = from.cy;
      endX = to.cx + to.w / 2;
      endY = to.cy;
    }
  }

  const dx = endX - startX;
  const dy = endY - startY;
  const mx = (startX + endX) / 2;
  const my = (startY + endY) / 2;

  let cpx = mx;
  let cpy = my;

  if (link.curve === 'left') {
    cpx = mx - Math.abs(dx) * 0.2 - 6;
    cpy = my + dy * 0.15;
  } else if (link.curve === 'right') {
    cpx = mx + Math.abs(dx) * 0.2 + 6;
    cpy = my + dy * 0.15;
  } else {
    cpx = mx;
    cpy = my - Math.sign(dy) * 2;
  }

  const t = 0.5;
  const midX = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * cpx + t * t * endX;
  const midY = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * cpy + t * t * endY;
  const d = `M ${startX},${startY} Q ${cpx},${cpy} ${endX},${endY}`;

  return { link, d, midX, midY };
}

export function buildLinkPaths(
  data: ConceptMapData,
  positioned: Record<string, PositionedNode>,
): LinkPath[] {
  return data.links
    .map((link) => buildLinkPath(link, positioned))
    .filter((path): path is LinkPath => path !== null);
}

export function splitNodeLabel(label: string): string[] {
  return label.split('\n');
}
