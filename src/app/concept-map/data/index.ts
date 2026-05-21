import type { ConceptMapMeta } from '../models/concept-map.model';
import { componentsMap } from './components-map';
import { infrastructureMap } from './infrastructure-map';
import { overviewMap } from './overview-map';
import { reactivityMap } from './reactivity-map';

export const angularConceptMaps: ConceptMapMeta[] = [
  {
    id: 'panorama',
    data: overviewMap,
    title: 'Visión General de Angular',
    subtitle: 'Framework SPA con TypeScript, componentes, servicios y CLI',
    badge: 'Panorama',
  },
  {
    id: 'componentes',
    data: componentsMap,
    title: 'Componentes y Plantillas',
    subtitle: 'Templates, data binding, directivas, pipes y ciclo de vida',
    badge: 'Rama 01',
  },
  {
    id: 'reactividad',
    data: reactivityMap,
    title: 'Reactividad',
    subtitle: 'Signals, RxJS, change detection e interoperabilidad',
    badge: 'Rama 02',
  },
  {
    id: 'infraestructura',
    data: infrastructureMap,
    title: 'Infraestructura',
    subtitle: 'Router, HTTP, formularios, testing y despliegue',
    badge: 'Rama 03',
  },
];
