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
  } } = {
    customNewTabRedirect: {
      title: 'Custom New Tab Redirect',
      description: 'A fast and customizable chrome extension for controlling a new tab page.',
      chips: ['Chrome Extension', 'Javascript', 'HTML', 'CSS'],
      images: ['/assets/images/cntrSettings.jpg', '/assets/images/cntrLogo.png'],
      pageLink: 'https://janton.dev/custom-new-tab-redirect',
      storeLink: 'https://chromewebstore.google.com/detail/enchpgheklgoheigdolnfaljblljonkd?utm_source=item-share-cb',
      githubLink: 'https://github.com/jantongiovanni/custom-new-tab-redirect',
    },
    topoMap: {
      title: 'TopoMap',
      description: 'The web\'s only vanilla javascript canvas implementation of the popular topographic map view.',
      chips: ['Codepen', 'Live Demo', 'Typescript', 'Perlin Noise', 'MarchingCubes'],
    },
    jantondev: {
      title: 'janton.dev',
      description: 'My personal website, built with Angular and Typescript and self-hosted with Coolify.',
      chips: ['Angular', 'Typescript', 'SCSS', 'HTML', 'Coolify', 'Hetzner'],
    }
  };

}
