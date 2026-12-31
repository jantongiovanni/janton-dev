import { DOCUMENT } from '@angular/common';
import {
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
  afterNextRender,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { loadFonts } from '../fonts';
import { InstallTarget, detectBrowser, installTarget } from '../startdesk-content';
import { OTHER, REASONS, RemovedAnswerSender, SendResult, describeSender, versionFrom } from './removed-answer';

const FAILED_TEXT: Record<Exclude<SendResult, 'sent'>, string> = {
  busy: 'Too many answers are coming in right now. Please try again later.',
  failed: 'That didn’t send. Check your connection and try again.',
};

/**
 * The page a browser opens when someone removes StartDesk
 * (janton.dev/startdesk/removed). Installed copies carry the address, so it has
 * to stay. Clicking a reason sends it at once, since few people do more than
 * that; words can follow in a second message. The privacy policy says what is
 * sent, so change both together.
 */
@Component({
  selector: 'app-sd-removed',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sd-removed.component.html',
  styleUrls: ['../startdesk.component.scss', './sd-removed.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class SdRemovedComponent implements OnInit, OnDestroy {
  readonly answers = [...REASONS, OTHER];
  readonly other = OTHER;

  /** The answer that was clicked; `answered` says whether it has been sent. */
  readonly picked = signal<string | null>(null);
  readonly answered = signal(false);
  readonly added = signal(false);
  readonly sending = signal(false);
  readonly error = signal('');
  /** One line above the words, which screen readers read out as it changes. */
  readonly status = computed(
    () => this.error() || (this.sending() ? 'Sending…' : this.answered() ? 'Sent. Thank you!' : ''),
  );
  /** What goes with an answer; empty until the browser is known. */
  readonly about = signal('');
  readonly install = signal<InstallTarget>(installTarget('chrome'));

  private readonly words = viewChild<ElementRef<HTMLTextAreaElement>>('words');

  constructor(
    private title: Title,
    private meta: Meta,
    private sender: RemovedAnswerSender,
    @Inject(DOCUMENT) private doc: Document,
  ) {
    // Only in a real browser: the built page is the same for everyone.
    afterNextRender(() => {
      this.about.set(describeSender(versionFrom(this.doc.location.hash), navigator.userAgent));
      this.install.set(installTarget(detectBrowser(navigator.userAgent)));
    });
  }

  ngOnInit(): void {
    this.title.setTitle('StartDesk · Why did you remove it?');
    this.meta.updateTag({ name: 'description', content: 'One question for people who removed StartDesk.' });
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
    loadFonts(this.doc);
  }

  ngOnDestroy(): void {
    this.title.setTitle('janton.dev');
    this.meta.removeTag('name="robots"');
  }

  async pick(answer: string): Promise<void> {
    if (this.sending() || this.answered()) return;
    this.picked.set(answer);
    this.error.set('');
    if (answer === OTHER) {
      setTimeout(() => this.words()?.nativeElement.focus());
      return;
    }
    if (await this.send(`Removed StartDesk: ${answer}`)) this.answered.set(true);
  }

  async addWords(event: Event, text: string): Promise<void> {
    event.preventDefault();
    const words = text.trim();
    if (this.sending()) return;
    if (!words) {
      this.error.set('Write something first.');
      this.words()?.nativeElement.focus();
      return;
    }
    const start = this.answered()
      ? `More on “${this.picked()}”, from someone who removed StartDesk:`
      : `Removed StartDesk: ${OTHER}`;
    if (await this.send(`${start}\n\n${words}`)) {
      this.answered.set(true);
      this.added.set(true);
    }
  }

  private async send(message: string): Promise<boolean> {
    this.sending.set(true);
    this.error.set('');
    const result = await this.sender.send(message, this.about());
    this.sending.set(false);
    if (result !== 'sent') this.error.set(FAILED_TEXT[result]);
    return result === 'sent';
  }
}
