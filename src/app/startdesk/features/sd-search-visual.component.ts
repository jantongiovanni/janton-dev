import { Component, ViewEncapsulation } from '@angular/core';
import { GLYPHS } from './glyphs';

/** The Search panel as "plan" is typed into it, for the feature grid. */
@Component({
  selector: 'sd-search-visual',
  standalone: true,
  templateUrl: './sd-search-visual.component.html',
  styleUrl: './sd-search-visual.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdSearchVisualComponent {
  readonly glyphs = GLYPHS;

  /** What typing "plan" finds, and where. */
  readonly found = [
    { where: 'This Desktop', glyph: 'doc', color: '#2f86ea', before: 'Trip ', match: 'plan', after: '', url: 'docs.google.com' },
    { where: 'Work', glyph: 'check', color: '#8b5cf6', before: 'Sprint ', match: 'plan', after: 'ning', url: 'linear.app' },
    { where: 'Weekend', glyph: 'chart', color: '#1fa55a', before: 'Meal ', match: 'plan', after: 's', url: 'sheets.google.com · Recipes' },
    { where: 'Open Tabs', glyph: 'photo', color: '#e5484d', before: 'Floor ', match: 'plan', after: ' ideas', url: 'pinterest.com' },
  ];
}
