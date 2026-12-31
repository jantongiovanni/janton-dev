import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHead } from '../../page-head';
import { loadFonts } from '../fonts';
import { SHARE } from '../startdesk-page';

/**
 * StartDesk's privacy policy (janton.dev/startdesk/privacy). The Chrome Web
 * Store, Firefox and the extension's About page point here, so keep the address,
 * and change the text and its date whenever StartDesk sends something new.
 */
@Component({
  selector: 'app-sd-privacy',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sd-privacy.component.html',
  styleUrls: ['../startdesk.component.scss', './sd-privacy.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class SdPrivacyComponent implements OnInit {
  constructor(
    private head: PageHead,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.head.set({
      path: '/startdesk/privacy/',
      title: 'StartDesk · Privacy policy',
      description: 'What StartDesk keeps in your browser, and the little that leaves it.',
      share: SHARE,
    });
    loadFonts(this.doc);
    // Coming from the landing page's footer, the page would open scrolled down.
    window.scrollTo(0, 0);
  }
}
