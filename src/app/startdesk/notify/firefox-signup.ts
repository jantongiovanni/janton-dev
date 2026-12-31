import { Injectable, isDevMode, signal } from '@angular/core';
import { SendResult, postToService } from '../feedback-service';

/** Whether an address looks like one, by the same rule as the service (feedback-service/). */
export function isEmail(text: string): boolean {
  return text.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(text);
}

/** Signs people up for the email about Firefox. The page offers it in a few places, which all know once it's done. */
@Injectable({ providedIn: 'root' })
export class FirefoxSignup {
  readonly joined = signal(false);

  /** Never rejects: an address that wasn't saved is a result to show. */
  async join(email: string): Promise<SendResult> {
    const result = await this.send(email);
    if (result === 'sent') this.joined.set(true);
    return result;
  }

  private async send(email: string): Promise<SendResult> {
    if (isDevMode()) {
      console.info('Firefox sign-up (dev, not sent)', email);
      return 'sent';
    }
    return postToService({ kind: 'firefox', email });
  }
}
