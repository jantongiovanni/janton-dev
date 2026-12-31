import { Component, ElementRef, Input, OnInit, ViewEncapsulation, signal, viewChild } from '@angular/core';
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
    } @else {
      <!-- Its own checks, so that every browser words them the same. -->
      <form novalidate (submit)="join($event, email.value)">
        @if (asked) {
          <p class="sd-notify-title">StartDesk isn’t ready for Firefox yet.</p>
        }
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
          <button type="submit" class="key key-blue" [attr.aria-disabled]="sending() ? true : null">
            Email me<span class="sd-wide-only">{{ asked ? 'when it is' : 'when it’s ready' }}</span>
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
    }
  `,
  encapsulation: ViewEncapsulation.None,
})
export class SdNotifyComponent implements OnInit {
  /** It answers someone who pressed "Add to Firefox", so it says why it's there and takes the cursor. */
  @Input() asked = false;

  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly error = signal('');
  readonly noteId = `sd-notify-note-${count++}`;

  private readonly field = viewChild<ElementRef<HTMLInputElement>>('email');

  constructor(readonly signup: FirefoxSignup) {}

  ngOnInit(): void {
    if (this.asked) setTimeout(() => this.field()?.nativeElement.focus());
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
