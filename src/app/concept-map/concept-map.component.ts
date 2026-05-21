import { Component, computed, input } from '@angular/core';

import type { ConceptMapData, MapNode } from './models/concept-map.model';
import {
  buildLinkPaths,
  buildPositionedNodes,
  splitNodeLabel,
} from './utils/concept-map-layout';

@Component({
  selector: 'app-concept-map',
  templateUrl: './concept-map.component.html',
  styleUrl: './concept-map.component.css',
})
export class ConceptMapComponent {
  readonly data = input.required<ConceptMapData>();
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly badge = input('Mapa');
  readonly mapId = input.required<string>();

  protected readonly markerId = computed(() => `arrow-${this.mapId()}`);

  protected readonly positioned = computed(() => buildPositionedNodes(this.data()));
  protected readonly linkPaths = computed(() => buildLinkPaths(this.data(), this.positioned()));
  protected readonly positionedList = computed(() => Object.values(this.positioned()));

  protected nodeClass(tone: MapNode['tone']): string {
    return `node node-${tone}`;
  }

  protected nodeLines(label: string): string[] {
    return splitNodeLabel(label);
  }

  protected lineHeight(tone: MapNode['tone']): number {
    return tone === 'leaf' ? 3.2 : 3.8;
  }

  protected labelWidth(label: string): number {
    return Math.max(label.length * 1.4, 8);
  }
}
