import type { ConceptMapData } from '../models/concept-map.model';

/** Panorama general del framework Angular. */
export const overviewMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    { id: 'angular', label: 'Angular', x: 95, y: 18, tone: 'root' },
    { id: 'spa', label: 'SPA con\nTypeScript', x: 95, y: 50, tone: 'section' },

    { id: 'componentes', label: 'Componentes', x: 35, y: 88, tone: 'core' },
    { id: 'servicios', label: 'Servicios', x: 95, y: 88, tone: 'core' },
    { id: 'router', label: 'Router', x: 155, y: 88, tone: 'core' },

    { id: 'template', label: 'Template\nHTML', x: 15, y: 128, tone: 'leaf' },
    { id: 'estilos', label: 'Estilos\nencapsulados', x: 55, y: 128, tone: 'leaf' },
    { id: 'di', label: 'Inyección de\nDependencias', x: 95, y: 128, tone: 'leaf' },
    { id: 'rutas', label: 'Rutas y\nLazy Loading', x: 135, y: 128, tone: 'leaf' },
    { id: 'guards', label: 'Guards y\nResolvers', x: 175, y: 128, tone: 'leaf' },

    { id: 'cli', label: 'Angular CLI', x: 55, y: 175, tone: 'section' },
    { id: 'standalone', label: 'Standalone\nComponents', x: 135, y: 175, tone: 'section' },

    { id: 'ng-serve', label: 'ng serve\nng build', x: 30, y: 215, tone: 'leaf' },
    { id: 'schematics', label: 'ng generate\ncomponent/service', x: 80, y: 215, tone: 'leaf' },
    { id: 'imports', label: 'imports[]\npor componente', x: 135, y: 215, tone: 'leaf' },
    { id: 'providers', label: 'app.config.ts\nproviders', x: 175, y: 215, tone: 'leaf' },

    { id: 'app', label: 'Aplicación web\nescalable y tipada', x: 95, y: 255, tone: 'root' },
  ],
  links: [
    { from: 'angular', to: 'spa', label: 'construye' },
    { from: 'spa', to: 'componentes', label: 'organiza en', curve: 'left' },
    { from: 'spa', to: 'servicios', label: 'delega lógica a' },
    { from: 'spa', to: 'router', label: 'navega con', curve: 'right' },

    { from: 'componentes', to: 'template', label: 'define', curve: 'left' },
    { from: 'componentes', to: 'estilos', label: 'encapsula', curve: 'right' },
    { from: 'servicios', to: 'di', label: 'se inyectan con' },
    { from: 'router', to: 'rutas', label: 'configura', curve: 'left' },
    { from: 'router', to: 'guards', label: 'protege con', curve: 'right' },

    { from: 'componentes', to: 'cli', label: 'se generan con', curve: 'left' },
    { from: 'componentes', to: 'standalone', label: 'evolucionan a', curve: 'right' },

    { from: 'cli', to: 'ng-serve', label: 'ejecuta', curve: 'left' },
    { from: 'cli', to: 'schematics', label: 'ofrece', curve: 'right' },
    { from: 'standalone', to: 'imports', label: 'declara', curve: 'left' },
    { from: 'standalone', to: 'providers', label: 'registra en', curve: 'right' },

    { from: 'template', to: 'app', label: 'componen', curve: 'left' },
    { from: 'di', to: 'app', label: 'soporta' },
    { from: 'rutas', to: 'app', label: 'estructuran', curve: 'right' },
    { from: 'schematics', to: 'app', label: 'aceleran', curve: 'left' },
  ],
};
