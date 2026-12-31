import { Component, ElementRef, Input, ViewEncapsulation, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SendResult } from '../feedback-service';
import { FirefoxSignup, isEmail } from './firefox-signup';

const FAILED_TEXT: Record<Exclude<SendResult, 'sent'>, string> = {
  busy: 'Too many people are signing up right now. Please try again later.',
  failed: 'That didn’t save. Check your connection and try again.',
};

/** Several forms can be on the page, and each one's note needs its own id. */
let count = 0;

/**
 * Asks for an email address, to tell its owner when StartDesk is ready for
 * Firefox. The privacy policy says what happens to it, so change both together.
 */
@Component({
  selector: 'sd-notify',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (signup.joined()) {
      <p class="sd-notify-joined" [attr.role]="sent() ? 'status' : null">
        Thanks! I’ll email you when it’s ready for Firefox.
      </p>
    } @else if (open || asked()) {
      <!-- Its own checks, so that every browser words them the same. -->
      <form class="sd-notify-form" novalidate (submit)="join($event, email.value)">
        <div class="sd-notify-row">
          <input
            #email
            type="email"
            name="email"
            autocomplete="email"
            placeholder="Your email address"
            aria-label="Your email address"
            [attr.aria-invalid]="error() ? true : null"
            [attr.aria-describedby]="noteId"
            (input)="error.set('')"
          />
          <!-- Blue is for the main button, which is the install button where this one opens from a link. -->
          <button
            type="submit"
            class="key"
            [class.key-blue]="open"
            [class.key-dark]="!open"
            [attr.aria-disabled]="sending() ? true : null"
          >
            Email me<span class="sd-wide-only">when it’s ready</span>
          </button>
        </div>
        <p [id]="noteId" class="sd-notify-note" role="status" [class.sd-notify-error]="error()">
          @if (error() || sending()) {
            {{ error() || 'Saving…' }}
          } @else {
            One email when it’s ready for Firefox, and nothing else.
            <a routerLink="/startdesk/privacy">Privacy policy</a>
          }
        </p>
      </form>
    } @else {
      <button type="button" class="sd-notify-ask" (click)="ask()">Email me when it’s ready</button>
    }
  `,
  encapsulation: ViewEncapsulation.None,
})
export class SdNotifyComponent {
  /** Show the form from the start, rather than a link that opens it. */
  @Input() open = false;

  readonly asked = signal(false);
  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly error = signal('');
  readonly noteId = `sd-notify-note-${count++}`;

  private readonly field = viewChild<ElementRef<HTMLInputElement>>('email');

  constructor(readonly signup: FirefoxSignup) {}

  ask(): void {
    this.asked.set(true);
    setTimeout(() => this.field()?.nativeElement.focus());
  }

  async join(event: Event, text: string): Promise<void> {
    event.preventDefault();
    if (this.sending()) return;
    const email = text.trim();
    if (!isEmail(email)) {
      this.error.set(email ? 'That doesn’t look like an email address.' : 'Type your email address first.');
      this.field()?.nativeElement.focus();
      return;
    }
    this.error.set('');
    this.sending.set(true);
    const result = await this.signup.join(email);
    this.sending.set(false);
    if (result === 'sent') this.sent.set(true);
    else this.error.set(FAILED_TEXT[result]);
  }
}
