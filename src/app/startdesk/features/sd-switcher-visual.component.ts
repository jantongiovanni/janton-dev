import { Component, ViewEncapsulation } from '@angular/core';
import { DEMO_DESKTOPS, SHOTS, isApplePlatform } from '../startdesk-content';

/** The Desktop switcher over a Desktop, with the keys that work it, for the feature grid. */
@Component({
  selector: 'sd-switcher-visual',
  standalone: true,
  templateUrl: './sd-switcher-visual.component.html',
  styleUrl: './sd-switcher-visual.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdSwitcherVisualComponent {
  readonly desktops = DEMO_DESKTOPS;
  readonly thumbs = SHOTS.thumbs;
  readonly apple = isApplePlatform(navigator.platform);
}
