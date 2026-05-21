import { Component } from '@angular/core';

import { ConceptMapComponent } from '../../concept-map/concept-map.component';
import { angularConceptMaps } from '../../concept-map/data';

@Component({
  selector: 'app-concept-map-page',
  imports: [ConceptMapComponent],
  templateUrl: './concept-map-page.component.html',
  styleUrl: './concept-map-page.component.css',
})
export class ConceptMapPageComponent {
  protected readonly maps = angularConceptMaps;

  protected print(): void {
    const previousTitle = document.title;
    document.title = 'Mapa Conceptual - Angular';
    document.body.classList.add('printing');

    const restore = (): void => {
      document.title = previousTitle;
      document.body.classList.remove('printing');
      window.removeEventListener('afterprint', restore);
    };

    window.addEventListener('afterprint', restore);
    window.print();
  }
}
