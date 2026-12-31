import { DOCUMENT } from '@angular/common';
import { Component, HostListener, Inject, Input, ViewEncapsulation } from '@angular/core';
import { SdNotifyComponent } from '../notify/sd-notify.component';
import { InstallTarget, installTarget } from '../startdesk-content';

/**
 * What's inside an install button, after anything of its own. It goes to the visitor's store, or to the
 * demo while StartDesk isn't in that store yet.
 */
@Component({
  selector: 'a[sdInstall]',
  standalone: true,
  template: `
    <ng-content />
    @if (install.href) {
      <svg aria-hidden="true"><use [attr.href]="'#sd-' + install.browser" /></svg>
      <span [class.sd-wide-only]="short">Add to {{ install.name }}</span>
      @if (short) {
        <span class="sd-narrow-only">Install</span>
      }
    } @else {
      <span [class.sd-wide-only]="short">See the demo</span>
      @if (short) {
        <span class="sd-narrow-only">Demo</span>
      }
    }
  `,
  host: { '[attr.href]': "install.href ?? '/startdesk#try'" },
  encapsulation: ViewEncapsulation.None,
})
export class SdInstallComponent {
  @Input() install: InstallTarget = installTarget('chrome');
  /** Say less on a phone, where the header has little room. */
  @Input() short = false;

  constructor(@Inject(DOCUMENT) private doc: Document) {}

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    if (this.install.href) return;
    event.preventDefault();
    this.doc.getElementById('try')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/** The other browsers' stores, and the ones StartDesk isn't in yet. */
@Component({
  selector: 'sd-install-note',
  standalone: true,
  imports: [SdNotifyComponent],
  template: `
    @if (install.others.length) {
      {{ install.href ? 'Also for' : 'Out now for' }}
      @for (other of install.others; track other.browser) {
        {{ $first ? '' : 'and' }} <a [href]="other.href">{{ other.name }}</a>{{ $last ? '.' : '' }}
      }
    }
    @if (install.soon) {
      {{ install.soon }} pending approval, available soon.
    }
    @if (install.notify === 'link') {
      <sd-notify />
    }
  `,
})
export class SdInstallNoteComponent {
  @Input() install: InstallTarget = installTarget('chrome');
}
