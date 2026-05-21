import type { ConceptMapData } from '../models/concept-map.model';

/** Componentes, plantillas, binding, directivas y pipes. */
export const componentsMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    { id: 'comp', label: 'Componentes', x: 95, y: 18, tone: 'core' },
    { id: 'decorator', label: '@Component\nselector · imports', x: 95, y: 50, tone: 'section' },

    { id: 'template', label: 'Plantillas', x: 35, y: 88, tone: 'section' },
    { id: 'binding', label: 'Data Binding', x: 95, y: 88, tone: 'section' },
    { id: 'directivas', label: 'Directivas', x: 155, y: 88, tone: 'section' },

    { id: 'control', label: '@if · @for\n@switch', x: 15, y: 128, tone: 'leaf' },
    { id: 'ngcontent', label: 'ng-content\nproyección', x: 55, y: 128, tone: 'leaf' },
    { id: 'interp', label: '{{ valor }}', x: 75, y: 128, tone: 'leaf' },
    { id: 'property', label: '[prop]="expr"', x: 95, y: 128, tone: 'leaf' },
    { id: 'event', label: '(click)="fn()"', x: 115, y: 128, tone: 'leaf' },
    { id: 'twoway', label: '[(ngModel)]', x: 135, y: 128, tone: 'leaf' },
    { id: 'attr', label: 'Directivas\natributo', x: 155, y: 128, tone: 'leaf' },
    { id: 'custom', label: 'Directivas\ncustom', x: 175, y: 128, tone: 'leaf' },

    { id: 'pipes', label: 'Pipes', x: 55, y: 175, tone: 'section' },
    { id: 'ciclo', label: 'Ciclo de vida', x: 135, y: 175, tone: 'section' },

    { id: 'date', label: 'date · currency\nasync · json', x: 25, y: 215, tone: 'leaf' },
    { id: 'custom-pipe', label: 'Pipe\ncustom', x: 75, y: 215, tone: 'leaf' },
    { id: 'oninit', label: 'ngOnInit\nngOnDestroy', x: 115, y: 215, tone: 'leaf' },
    { id: 'comunicacion', label: 'input() · output()\nmodel()', x: 165, y: 215, tone: 'leaf' },

    { id: 'vista', label: 'Vista declarativa\nreutilizable', x: 95, y: 255, tone: 'root' },
  ],
  links: [
    { from: 'comp', to: 'decorator', label: 'se declara con' },
    { from: 'decorator', to: 'template', label: 'incluye', curve: 'left' },
    { from: 'decorator', to: 'binding', label: 'conecta con' },
    { from: 'decorator', to: 'directivas', label: 'extiende con', curve: 'right' },

    { from: 'template', to: 'control', label: 'usa', curve: 'left' },
    { from: 'template', to: 'ngcontent', label: 'proyecta con', curve: 'right' },
    { from: 'binding', to: 'interp', label: 'interpolación', curve: 'left' },
    { from: 'binding', to: 'property', label: 'propiedades' },
    { from: 'binding', to: 'event', label: 'eventos' },
    { from: 'binding', to: 'twoway', label: 'bidireccional', curve: 'right' },
    { from: 'directivas', to: 'attr', label: 'modifican', curve: 'left' },
    { from: 'directivas', to: 'custom', label: 'personalizan', curve: 'right' },

    { from: 'template', to: 'pipes', label: 'transforma con', curve: 'left' },
    { from: 'comp', to: 'ciclo', label: 'gestiona', curve: 'right' },

    { from: 'pipes', to: 'date', label: 'integrados', curve: 'left' },
    { from: 'pipes', to: 'custom-pipe', label: 'custom', curve: 'right' },
    { from: 'ciclo', to: 'oninit', label: 'hooks', curve: 'left' },
    { from: 'ciclo', to: 'comunicacion', label: 'comunica con', curve: 'right' },

    { from: 'control', to: 'vista', label: 'renderizan', curve: 'left' },
    { from: 'property', to: 'vista', label: 'actualizan' },
    { from: 'date', to: 'vista', label: 'formatean', curve: 'right' },
    { from: 'comunicacion', to: 'vista', label: 'componen', curve: 'right' },
  ],
};
