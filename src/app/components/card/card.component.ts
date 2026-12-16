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
    timeline? : {
      startDate: string,
      endDate: string,
      title: string,
      description: string[],
      chips?: string[],
    }[],
  }} = {
    startdesk: {
      title: 'StartDesk',
      description: 'A browser new tab extension that turns every new tab into a fast, calm desktop of cards for your links, notes and tools.',
      chips: ['Browser Extension', 'Chrome', 'Firefox', 'Typescript', 'New!'],
      images: ['/assets/startdesk/card.webp'],
      pageLink: '/startdesk',
    },
    customNewTabRedirect: {
      title: 'Custom New Tab Redirect',
      description: 'A fast and customizable chrome extension for controlling a new tab page.',
      chips: ['Chrome Extension', 'Javascript', 'HTML', 'CSS'],
      images: ['/assets/images/cntrLogo.png'], //'/assets/images/cntrSettings.jpg',
      //pageLink: 'https://janton.dev/custom-new-tab-redirect',
      storeLink: 'https://chromewebstore.google.com/detail/enchpgheklgoheigdolnfaljblljonkd?utm_source=item-share-cb',
      githubLink: 'https://github.com/jantongiovanni/custom-new-tab-redirect',
    },
    topoMap: {
      title: 'TopoMap',
      description: 'The web\'s only vanilla javascript canvas implementation of the popular topographic map view.',
      chips: ['Codepen', 'Live Demo', 'Typescript', 'Perlin Noise', 'Marching Cubes'],
      images: ['/assets/images/topo.png'],
      //pageLink: 'https://janton.dev/topomap',
      demoLink: 'https://codepen.io/josev1207/pen/ZEdEmgQ',
    },
    jantondev: {
      title: 'janton.dev',
      description: 'My personal site, built with Angular and Typescript and self-hosted with Coolify.',
      chips: ['Angular', 'Typescript', 'SCSS', 'HTML', 'Coolify', 'Hetzner'],
      images: ['/assets/images/jantondev.png'],
      pageLink: 'https://janton.dev',
      githubLink: 'https://github.com/jantongiovanni/janton-dev',
    },
    bizzycar: {
      title: 'Frontend Engineer · BizzyCar',
      description: 'Build, style, and maintain critical components used to construct BizzyCar\'s frontend, across internal and customer-facing applications on mobile and the web to create a first of its kind Automated Service Recall Management Platform.',
      images: ['/assets/images/bizzycar.png'],
      pageLink: 'https://bizzycar.com',
      githubLink: 'https://github.com/bizzycar-garage',
      timeline: [
        {
          startDate: '2021',
          endDate: 'Present',
          title: 'Web · BizzyCar Hive',
          description: ['Developing web applications for customer facing and internal products, architected new platforms, pages and features, such as: Internal Dialer platform, Message Center, Mobile Service Dispatcher, Self Serve Scheduling, and public landing pages.', 
          'Working together with other team members to regularly deliver high quality, well tested, and on time features through an Agile driven development process.',
          'Integration and support of FullCalendar components, Google Maps API for displaying maps, markers and routes, and full time zone consistency across all apps for accurate scheduling with Luxon.',
          'Building emails with SendGrid and mjml.',
          'Thorough Unit testing with Jasmine and UI driven tests with Cypress.',
          'Identifying and resolving production issues.',
          'Implementing best practice methods for performance as well as detecting and optimizing areas of improvement for the existing codebase.'],
          chips: ['Angular', 'Typescript', 'SCSS', 'HTML', 'Luxon', 'Google Maps API' , 'SendGrid', 'FullCalendar', 'Jasmine', 'Cypress', 'Agile', 'mjml'],
        },
        {
          startDate: '2021',
          endDate: '2023',
          title: 'Mobile · BizzyCar Driver App',
          description: ['Lead development of a mobile application for iOS and Android',
          'Worked with Product, Design, and Backend teams to build an app for drivers and mobile service technicians to manage, navigate to, and work on appointments',
          'Deployed the app to Google and Apple app stores',
          'Implemented state management, bridging native components, permissions handling',
          'Integrated Mapbox for in-app navigation',
          'Created a Multi-point Inspection tool',
          'Handled React Native upgrades over multiple major versions'],
          chips: ['React Native', 'Typescript', 'SCSS', 'HTML', 'iOS', 'Android', 'Swift', 'Kotlin', 'Redux', 'Mapbox', 'Agile'],
        },
      ]
    }
  };

}
