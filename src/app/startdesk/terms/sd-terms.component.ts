import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHead } from '../../page-head';
import { loadFonts } from '../fonts';
import { SHARE } from '../startdesk-page';

/**
 * StartDesk's Terms of Service (janton.dev/startdesk/terms), for the extension
 * and the Supporter Pack. Creem asks for them, and the extension's About page
 * points here, so keep the address, and change the date along with the text.
 * The look is the privacy policy's.
 */
@Component({
  selector: 'app-sd-terms',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sd-terms.component.html',
  styleUrls: ['../startdesk.component.scss', '../privacy/sd-privacy.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class SdTermsComponent implements OnInit {
  constructor(
    private head: PageHead,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.head.set({
      path: '/startdesk/terms/',
      title: 'StartDesk · Terms of Service',
      description: 'The terms for using StartDesk and buying the Supporter Pack.',
      share: SHARE,
    });
    loadFonts(this.doc);
    // Coming from the landing page's footer, the page would open scrolled down.
    window.scrollTo(0, 0);
  }
}
