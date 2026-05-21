import type { ConceptMapData } from '../models/concept-map.model';

/** Router, HTTP, formularios, testing y despliegue. */
export const infrastructureMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    { id: 'infra', label: 'Infraestructura\nAngular', x: 95, y: 18, tone: 'root' },

    { id: 'router', label: 'Router', x: 35, y: 58, tone: 'core' },
    { id: 'http', label: 'HTTP Client', x: 95, y: 58, tone: 'core' },
    { id: 'forms', label: 'Formularios', x: 155, y: 58, tone: 'core' },

    { id: 'routes', label: 'Routes[]\napp.routes.ts', x: 15, y: 98, tone: 'leaf' },
    { id: 'lazy', label: 'loadComponent\nLazy Loading', x: 55, y: 98, tone: 'leaf' },
    { id: 'get-post', label: 'GET · POST\nPATCH · DELETE', x: 85, y: 98, tone: 'leaf' },
    { id: 'interceptor', label: 'Interceptors\nauth · errores', x: 115, y: 98, tone: 'leaf' },
    { id: 'template-f', label: 'Template-driven\nngModel', x: 145, y: 98, tone: 'leaf' },
    { id: 'reactive-f', label: 'Reactive Forms\nFormBuilder', x: 175, y: 98, tone: 'leaf' },

    { id: 'seguridad', label: 'Seguridad de rutas', x: 55, y: 145, tone: 'section' },
    { id: 'calidad', label: 'Calidad y build', x: 135, y: 145, tone: 'section' },

    { id: 'canguards', label: 'canActivate\ncanDeactivate', x: 25, y: 185, tone: 'leaf' },
    { id: 'resolver', label: 'Resolvers\nprecarga datos', x: 75, y: 185, tone: 'leaf' },
    { id: 'testbed', label: 'TestBed\nunit tests', x: 115, y: 185, tone: 'leaf' },
    { id: 'build', label: 'ng build\nAOT · tree-shake', x: 155, y: 185, tone: 'leaf' },

    { id: 'deploy', label: 'Despliegue\nSPA estática', x: 95, y: 230, tone: 'section' },

    { id: 'dist', label: 'dist/\nNginx · Vercel', x: 55, y: 260, tone: 'leaf' },
    { id: 'ssr', label: 'SSR/SSG\nUniversal', x: 135, y: 260, tone: 'leaf' },
  ],
  links: [
    { from: 'infra', to: 'router', label: 'navega con', curve: 'left' },
    { from: 'infra', to: 'http', label: 'consume APIs con' },
    { from: 'infra', to: 'forms', label: 'captura datos con', curve: 'right' },

    { from: 'router', to: 'routes', label: 'define', curve: 'left' },
    { from: 'router', to: 'lazy', label: 'optimiza con', curve: 'right' },
    { from: 'http', to: 'get-post', label: 'métodos', curve: 'left' },
    { from: 'http', to: 'interceptor', label: 'extiende con', curve: 'right' },
    { from: 'forms', to: 'template-f', label: 'modo', curve: 'left' },
    { from: 'forms', to: 'reactive-f', label: 'modo', curve: 'right' },

    { from: 'router', to: 'seguridad', label: 'protege con', curve: 'left' },
    { from: 'http', to: 'calidad', label: 'se prueba con', curve: 'right' },

    { from: 'seguridad', to: 'canguards', label: 'guards', curve: 'left' },
    { from: 'seguridad', to: 'resolver', label: 'precarga con', curve: 'right' },
    { from: 'calidad', to: 'testbed', label: 'unit tests', curve: 'left' },
    { from: 'calidad', to: 'build', label: 'compila con', curve: 'right' },

    { from: 'build', to: 'deploy', label: 'genera' },
    { from: 'deploy', to: 'dist', label: 'sirve desde', curve: 'left' },
    { from: 'deploy', to: 'ssr', label: 'opcionalmente', curve: 'right' },

    { from: 'lazy', to: 'deploy', label: 'reduce bundle de', curve: 'left' },
    { from: 'interceptor', to: 'deploy', label: 'centraliza auth en', curve: 'right' },
  ],
};
