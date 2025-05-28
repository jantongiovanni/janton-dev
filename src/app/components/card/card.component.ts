import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() key: string = '';

   data: { [key: string]: { 
    title: string;
    description: string,
    chips?: string[],
    images?: string[],
    pageLink?: string,
    storeLink?: string,
    githubLink?: string,
    demoLink?: string,
  } } = {
    customNewTabRedirect: {
      title: 'Custom New Tab Redirect',
      description: 'A fast and customizable chrome extension for controlling a new tab page.',
      chips: ['Chrome Extension', 'Javascript', 'HTML', 'CSS'],
      images: ['/assets/images/cntrLogo.png'], //'/assets/images/cntrSettings.jpg',
      pageLink: 'https://janton.dev/custom-new-tab-redirect',
      storeLink: 'https://chromewebstore.google.com/detail/enchpgheklgoheigdolnfaljblljonkd?utm_source=item-share-cb',
      githubLink: 'https://github.com/jantongiovanni/custom-new-tab-redirect',
    },
    topoMap: {
      title: 'TopoMap',
      description: 'The web\'s only vanilla javascript canvas implementation of the popular topographic map view.',
      chips: ['Codepen', 'Live Demo', 'Typescript', 'Perlin Noise', 'MarchingCubes'],
      images: ['/assets/images/topo.png'],
      pageLink: 'https://janton.dev/topomap',
      demoLink: 'https://codepen.io/josev1207/pen/ZEdEmgQ',
    },
    jantondev: {
      title: 'janton.dev',
      description: 'My personal website, built with Angular and Typescript and self-hosted with Coolify.',
      chips: ['Angular', 'Typescript', 'SCSS', 'HTML', 'Coolify', 'Hetzner'],
      images: ['/assets/images/jantondev.png'],
      pageLink: 'https://janton.dev',
      githubLink: 'https://github.com/jantongiovanni/janton-dev',
    }
  };

}
