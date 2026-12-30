import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { loadFonts } from '../fonts';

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
export class SdTermsComponent implements OnInit, OnDestroy {
  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('StartDesk · Terms of Service');
    this.meta.updateTag({
      name: 'description',
      content: 'The terms for using StartDesk and buying the Supporter Pack.',
    });
    loadFonts(this.doc);
    // Coming from the landing page's footer, the page would open scrolled down.
    window.scrollTo(0, 0);
  }

  ngOnDestroy(): void {
    this.title.setTitle('janton.dev');
  }
}
