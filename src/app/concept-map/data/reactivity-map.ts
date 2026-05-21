import type { ConceptMapData } from '../models/concept-map.model';

/** Signals, RxJS, change detection y estado reactivo. */
export const reactivityMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    { id: 'react', label: 'Reactividad', x: 95, y: 18, tone: 'root' },

    { id: 'signals', label: 'Signals', x: 55, y: 58, tone: 'core' },
    { id: 'rxjs', label: 'RxJS', x: 135, y: 58, tone: 'core' },

    { id: 'signal', label: 'signal()\n.set() · .update()', x: 25, y: 98, tone: 'leaf' },
    { id: 'computed', label: 'computed()\nderivados', x: 65, y: 98, tone: 'leaf' },
    { id: 'effect', label: 'effect()\nefectos', x: 95, y: 98, tone: 'leaf' },
    { id: 'observable', label: 'Observable\nstreams', x: 115, y: 98, tone: 'leaf' },
    { id: 'operators', label: 'map · switchMap\ndebounceTime', x: 155, y: 98, tone: 'leaf' },
    { id: 'subject', label: 'Subject\nBehaviorSubject', x: 175, y: 98, tone: 'leaf' },

    { id: 'cd', label: 'Change\nDetection', x: 95, y: 145, tone: 'section' },

    { id: 'default', label: 'Default\nZone.js', x: 55, y: 185, tone: 'leaf' },
    { id: 'onpush', label: 'OnPush\noptimizado', x: 95, y: 185, tone: 'leaf' },
    { id: 'zoneless', label: 'Zoneless\n(experimental)', x: 135, y: 185, tone: 'leaf' },

    { id: 'interop', label: 'Interoperabilidad', x: 95, y: 222, tone: 'section' },

    { id: 'tosignal', label: 'toSignal()\nObservable → signal', x: 55, y: 255, tone: 'leaf' },
    { id: 'async', label: 'async pipe\ntemplate', x: 135, y: 255, tone: 'leaf' },
  ],
  links: [
    { from: 'react', to: 'signals', label: 'moderniza con', curve: 'left' },
    { from: 'react', to: 'rxjs', label: 'integra', curve: 'right' },

    { from: 'signals', to: 'signal', label: 'estado', curve: 'left' },
    { from: 'signals', to: 'computed', label: 'deriva' },
    { from: 'signals', to: 'effect', label: 'reacciona con', curve: 'right' },
    { from: 'rxjs', to: 'observable', label: 'emite', curve: 'left' },
    { from: 'rxjs', to: 'operators', label: 'transforma con' },
    { from: 'rxjs', to: 'subject', label: 'multicast con', curve: 'right' },

    { from: 'signals', to: 'cd', label: 'marca dirty', curve: 'left' },
    { from: 'rxjs', to: 'cd', label: 'dispara con', curve: 'right' },

    { from: 'cd', to: 'default', label: 'modo', curve: 'left' },
    { from: 'cd', to: 'onpush', label: 'estrategia' },
    { from: 'cd', to: 'zoneless', label: 'evoluciona a', curve: 'right' },

    { from: 'signals', to: 'interop', label: 'conecta vía', curve: 'left' },
    { from: 'rxjs', to: 'interop', label: 'conecta vía', curve: 'right' },

    { from: 'interop', to: 'tosignal', label: 'convierte', curve: 'left' },
    { from: 'interop', to: 'async', label: 'renderiza con', curve: 'right' },
  ],
};
