import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { loadFonts } from '../fonts';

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
export class SdPrivacyComponent implements OnInit, OnDestroy {
  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('StartDesk · Privacy policy');
    this.meta.updateTag({
      name: 'description',
      content: 'What StartDesk keeps in your browser, and the little that leaves it.',
    });
    loadFonts(this.doc);
    // Coming from the landing page's footer, the page would open scrolled down.
    window.scrollTo(0, 0);
  }

  ngOnDestroy(): void {
    this.title.setTitle('janton.dev');
  }
}
